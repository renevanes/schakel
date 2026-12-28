import { describe, expect, it } from 'vitest';
import { FlashProblem, flash, writeCommands, type PortLike } from '../src/board-serial.ts';

/** Een nagebootst bordje met MicroPython: het antwoordt zoals de raw REPL en bewaart main.py. */
function fakeBoard(opts: { micropython?: boolean; failOn?: string } = {}) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  let push: (s: string) => void = () => undefined, raw = false, line = '';
  const files: Record<string, string> = {};
  let f = '', resets = 0, closed = false;
  const readable = new ReadableStream<Uint8Array>({ start(c) { push = (s) => c.enqueue(enc.encode(s)); }, cancel() { /* klaar */ } });
  const run = (cmd: string): string => {
    if (opts.failOn && cmd.includes(opts.failOn)) return 'Traceback (most recent call last):\r\nOSError: 28';
    if (cmd === "f=open('main.py','w')") { f = ''; return ''; }
    const m = /^f\.write\((".*")\)$/s.exec(cmd);
    if (m) { f += JSON.parse(m[1]); return ''; }
    if (cmd === 'f.close()') { files['main.py'] = f; return ''; }
    return 'NameError';
  };
  const writable = new WritableStream<Uint8Array>({
    write(chunk) {
      if (!opts.micropython) return;
      for (const ch of dec.decode(chunk)) {
        if (ch === '\x01') { raw = true; line = ''; push('\r\nraw REPL; CTRL-B to exit\r\n>'); }
        else if (ch === '\x02') raw = false;
        else if (ch === '\x04') { if (raw) { const err = run(line); push('OK' + '\x04' + err + '\x04>'); line = ''; } else resets++; }
        else if (ch === '\x03') line = '';
        else if (raw) line += ch;
      }
    },
  });
  const port: PortLike = { async open() { /* open */ }, async close() { closed = true; }, readable, writable };
  return { port, files, resets: () => resets, closed: () => closed };
}

describe('Zet op mijn bordje', () => {
  it('maakt veilige schrijfopdrachten, ook met aanhalingstekens en regels', () => {
    const code = 'from microbit import *\ndisplay.scroll("Hoi \'daar\'")\n';
    const cmds = writeCommands(code, 10);
    expect(cmds[0]).toBe("f=open('main.py','w')");
    expect(cmds.slice(1, -1).map((c) => JSON.parse(c.slice(8, -1))).join('')).toBe(code);
  });

  it('zet main.py op een bordje met MicroPython en herstart het', async () => {
    const b = fakeBoard({ micropython: true });
    const code = 'from microbit import *\n' + 'display.show(Image.HEART)\n'.repeat(30);
    const steps: number[] = [];
    await flash(b.port, code, (n) => steps.push(n), 500);
    expect(b.files['main.py']).toBe(code);
    expect(b.resets()).toBe(1);
    expect(b.closed()).toBe(true);
    expect(steps.at(-1)).toBe(writeCommands(code).length);
  });

  it('zegt het als er geen MicroPython op staat', async () => {
    const b = fakeBoard({ micropython: false });
    await expect(flash(b.port, 'x = 1', undefined, 300)).rejects.toMatchObject({ code: 'geen-micropython' });
    expect(b.closed()).toBe(true);
  });

  it('geeft de foutmelding van het bordje door', async () => {
    const b = fakeBoard({ micropython: true, failOn: 'f.close' });
    const err = await flash(b.port, 'x = 1', undefined, 500).catch((e: FlashProblem) => e);
    expect(err).toBeInstanceOf(FlashProblem);
    expect((err as FlashProblem).code).toBe('fout-in-code');
    expect((err as FlashProblem).detail).toBe('OSError: 28');
  });
});
