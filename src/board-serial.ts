/**
 * Zet op mijn bordje: de Python-code met één klik als main.py op een micro:bit of Raspberry Pi Pico zetten.
 * Dat gaat via Web Serial naar de MicroPython-prompt (de raw REPL), op dezelfde manier als Thonny en microfs.
 * Het bordje moet MicroPython al hebben. Kan de browser geen Web Serial (Firefox, Safari, telefoon, de app),
 * dan blijft kopiëren de manier. Er gaat niets naar een server.
 */

/** Het stukje van een SerialPort dat we gebruiken. Zo kunnen de tests een nagebootst bordje gebruiken. */
export interface PortLike {
  open(o: { baudRate: number }): Promise<void>;
  close(): Promise<void>;
  readable: ReadableStream<Uint8Array> | null;
  writable: WritableStream<Uint8Array> | null;
}
export type BoardKind = 'microbit' | 'pico' | 'esp32';
export type FlashError = 'geen-keuze' | 'geen-micropython' | 'fout-in-code' | 'verbinding';
export class FlashProblem extends Error {
  public code: FlashError;
  public detail: string;
  constructor(code: FlashError, detail = '') { super(code); this.code = code; this.detail = detail; }
}

/** Kan deze browser het? Niet in de Android-app (WebView) en niet zonder Web Serial. */
export const serialSupported = (): boolean => typeof navigator !== 'undefined' && 'serial' in navigator && window.isSecureContext;

/** USB-fabrikanten: micro:bit (Arm DAPLink), Raspberry Pi (Pico), en voor de ESP32 Espressif zelf of de USB-chip op de DevKit (Silicon Labs, WCH). */
const FILTERS = { microbit: [{ usbVendorId: 0x0d28 }], pico: [{ usbVendorId: 0x2e8a }], esp32: [{ usbVendorId: 0x303a }, { usbVendorId: 0x10c4 }, { usbVendorId: 0x1a86 }] };

export async function pickPort(kind: BoardKind): Promise<PortLike> {
  const serial = (navigator as unknown as { serial: { requestPort(o: unknown): Promise<PortLike> } }).serial;
  try { return await serial.requestPort({ filters: FILTERS[kind] }); } catch { throw new FlashProblem('geen-keuze'); }
}

/** Python-tekst als veilige letterlijke string, in stukjes, zodat de kleine buffer van een micro:bit niet volloopt. */
export function writeCommands(code: string, chunk = 200): string[] {
  const out = ["f=open('main.py','w')"];
  for (let i = 0; i < code.length; i += chunk) out.push('f.write(' + JSON.stringify(code.slice(i, i + chunk)) + ')');
  out.push('f.close()');
  return out;
}

/** Een open gesprek met de MicroPython-prompt van een bordje. */
interface Repl { send(s: string): Promise<void>; until(needle: string, ms?: number): Promise<string>; sluit(): Promise<void> }
/**
 * Opent de verbinding en de raw REPL: Ctrl-C stopt wat draait en Ctrl-A opent de raw REPL. Daarna eindigt elk commando met Ctrl-D
 * en antwoordt het bordje met OK, de uitvoer, \x04, de fout, \x04 en weer >. Ctrl-B sluit af, Ctrl-D herstart en start main.py.
 */
async function openRepl(port: PortLike, timeout: number, settle: number): Promise<Repl> {
  try { await port.open({ baudRate: 115200 }); } catch { throw new FlashProblem('verbinding'); }
  /* Een DevKit met een USB-chip start soms opnieuw als de verbinding opengaat: even wachten tot MicroPython klaar is. */
  if (settle) await pause(settle);
  const writer = port.writable!.getWriter(), reader = port.readable!.getReader();
  const enc = new TextEncoder(), dec = new TextDecoder();
  let buffer = '';
  /** Eén lopende leesopdracht, ook als de tijd eerder om was: anders gaat een stukje tekst verloren. */
  let pending: Promise<ReadableStreamReadResult<Uint8Array>> | null = null;
  const send = async (s: string) => { const b = enc.encode(s); for (let i = 0; i < b.length; i += 64) { await writer.write(b.slice(i, i + 64)); await pause(4); } };
  /** Leest tot er een stukje tekst binnen is, of tot de tijd om is. */
  const until = async (needle: string, ms = timeout): Promise<string> => {
    const end = Date.now() + ms;
    while (!buffer.includes(needle)) {
      const left = end - Date.now();
      if (left <= 0) throw new FlashProblem('geen-micropython');
      pending ??= reader.read();
      const r = await Promise.race([pending, pause(left).then(() => null)]);
      if (r === null) continue;
      pending = null;
      if (r.done) throw new FlashProblem('verbinding');
      buffer += dec.decode(r.value, { stream: true });
    }
    const i = buffer.indexOf(needle) + needle.length, got = buffer.slice(0, i);
    buffer = buffer.slice(i);
    return got;
  };
  const sluit = async () => {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock(); writer.releaseLock();
    await port.close().catch(() => undefined);
  };
  try {
    await send('\r\x03\x03');
    await pause(150);
    buffer = '';
    await send('\x01');
    await until('raw REPL; CTRL-B to exit\r\n>');
  } catch (e) { await sluit(); throw e; }
  return { send, until, sluit };
}

/** Zet de code als main.py op het bordje en start hem. */
export async function flash(port: PortLike, code: string, onStep: (done: number, total: number) => void = () => undefined, timeout = 4000, settle = 0): Promise<void> {
  const { send, until, sluit } = await openRepl(port, timeout, settle);
  try {
    const list = writeCommands(code);
    for (let n = 0; n < list.length; n++) {
      await send(list[n] + '\x04');
      await until('OK');
      const answer = await until('\x04>');
      const error = answer.split('\x04')[1] ?? '';
      if (error.trim()) throw new FlashProblem('fout-in-code', error.trim().split('\n').pop());
      onStep(n + 1, list.length);
    }
    await send('\x02');
    await pause(50);
    await send('\x04');
  } finally { await sluit(); }
}

/**
 * Laat een programma op het bordje draaien zonder het te bewaren, en geeft elke regel die het afdrukt door. Wat er al op stond
 * (main.py) blijft staan en start weer als je stopt. De belofte is klaar als stop() is aangeroepen, en mislukt als de verbinding wegvalt.
 */
export async function volg(port: PortLike, code: string, regel: (s: string) => void, stopt: () => boolean, timeout = 4000, settle = 0): Promise<void> {
  const { send, until, sluit } = await openRepl(port, timeout, settle);
  try {
    await send(code + '\x04');
    await until('OK');
    while (!stopt()) {
      const r = (await until('\n')).trim();
      /* Een \x04 in de uitvoer betekent dat het programma ophield, met de fout erachter. */
      if (r.includes('\x04')) throw new FlashProblem('fout-in-code', (r + '\n' + await until('\x04>', 1000).catch(() => '')).replace(/[\x04>]/g, '').trim().split('\n').pop());
      if (r) regel(r);
    }
    await send('\x03\x03');
    await pause(50);
    await send('\x02');
    await pause(50);
    await send('\x04');
  } finally { await sluit(); }
}

const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
