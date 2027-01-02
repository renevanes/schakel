#!/usr/bin/env node
/**
 * Brengt een nieuwe versie van de Android-app uit. Draait in de workflow Publiceren, na npm run build.
 *
 *   node scripts/app-uitbrengen.mjs            schrijft app/update.json, app/web.zip en zo nodig app/Schakel.apk
 *   node scripts/app-uitbrengen.mjs --proef    bouwt alles in build/app, de gepubliceerde bestanden blijven staan
 *
 * Nodig: keys/ (ontsleuteld uit android/sleutels.tar.gz.enc) en de Android SDK.
 * - web.zip is de gebouwde site, ondertekend met keys/update-ec.pem. De app haalt hem zelf op.
 * - De APK wordt alleen opnieuw gemaakt als de Android-code (android/) veranderd is, of als hij nog niet bestaat.
 *   Dan gaat nativeLevel omhoog en vraagt de app om de nieuwe APK te installeren.
 * Versiecode: 0.22 wordt 22, 1.3 wordt 10003. Zo loopt hij gelijk op met de versie van Schakel.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const proef = process.argv.includes('--proef');
const KEYS = process.env.KEYS_DIR ?? 'keys';
const sha = (b) => createHash('sha256').update(b).digest('hex');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)])).sort();
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: ['ignore', 'inherit', 'inherit'], ...opts, env: { ...process.env, ...(opts.env ?? {}) } });

const log = JSON.parse(readFileSync('changelog.json', 'utf8'));
const name = log[0].version.split('.').slice(0, 2).join('.');
const [major, minor] = name.split('.').map(Number);
const code = major * 10000 + minor;
const notes = (log[0].changes ?? []).join('\n');

/* Een vingerafdruk van de Android-code, zonder versienummers. Verandert hij, dan is er een nieuwe APK nodig. */
const h = createHash('sha256');
for (const f of [...walk('android/java'), ...walk('android/res'), 'android/AndroidManifest.xml']) { h.update(relative('.', f)); h.update(readFileSync(f)); }
const nativeHash = h.digest('hex');
const sourceLevel = Number(/NATIVE_LEVEL = (\d+);/.exec(readFileSync('android/java/nl/esape/schakel/Updater.java', 'utf8'))[1]);
const prev = existsSync('app/update.json') ? JSON.parse(readFileSync('app/update.json', 'utf8')) : null;
let nativeLevel = Math.max(prev?.nativeLevel ?? 0, sourceLevel);
const newApk = !prev || prev.nativeHash !== nativeHash || !existsSync('app/Schakel.apk');
if (prev && prev.nativeHash !== nativeHash) nativeLevel++;
console.log(`app: versie ${name} (code ${code}), nativeLevel ${nativeLevel}${newApk ? ', nieuwe APK' : ', APK blijft'}`);

const B = 'build/app-uit';
rmSync(B, { recursive: true, force: true });
mkdirSync(B, { recursive: true });

/* De app weigert een update met te veel bestanden of die te groot is. Beter hier stoppen dan een update uitbrengen die geen telefoon aanneemt. */
const updater = readFileSync('android/java/nl/esape/schakel/Updater.java', 'utf8');
const maxFiles = Number(/MAX_FILES = (\d+)/.exec(updater)[1]), maxWeb = Number(/MAX_WEB = (\d+) \* 1024 \* 1024/.exec(updater)[1]) * 1024 * 1024;
const aantal = walk('dist').length;
if (aantal > maxFiles) throw new Error(`De site heeft ${aantal} bestanden en de app neemt er hooguit ${maxFiles} aan (MAX_FILES in Updater.java)`);

/* De site als zip, ondertekend met de updatesleutel. De app controleert de handtekening voordat hij iets gebruikt. */
const zip = join(B, 'web.zip');
run('zip', ['-q', '-r', '-X', join(process.cwd(), zip), '.'], { cwd: 'dist' });
if (statSync(zip).size > maxWeb) throw new Error(`web.zip is ${statSync(zip).size} bytes en de app neemt er hooguit ${maxWeb} aan (MAX_WEB in Updater.java)`);
run('openssl', ['dgst', '-sha256', '-sign', join(KEYS, 'update-ec.pem'), '-out', join(B, 'web.sig'), zip]);
const pub = execFileSync('openssl', ['ec', '-in', join(KEYS, 'update-ec.pem'), '-pubout'], { stdio: ['ignore', 'pipe', 'ignore'] });
writeFileSync(join(B, 'update-ec.pub'), pub);
run('openssl', ['dgst', '-sha256', '-verify', join(B, 'update-ec.pub'), '-signature', join(B, 'web.sig'), zip]);
/* De sleutel in de app moet bij deze sleutel horen, anders weigert elke app de update. */
const inApp = /UPDATE_KEY = "([^"]+)"/.exec(updater)[1];
const der = execFileSync('openssl', ['ec', '-in', join(KEYS, 'update-ec.pem'), '-pubout', '-outform', 'DER'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString('base64');
if (der !== inApp) {
  if (!proef) throw new Error('De updatesleutel in Updater.java hoort niet bij keys/update-ec.pem');
  console.log('app: proef met een andere sleutel dan in de app; prima om te testen of alles bouwt');
}

if (newApk) run('bash', ['scripts/app-bouwen.sh'], { env: { KEYS_DIR: KEYS, VERSION_CODE: String(code), VERSION_NAME: name, NATIVE_LEVEL: String(nativeLevel) } });

const zipBytes = readFileSync(zip);
const update = {
  versionCode: code, versionName: name, nativeLevel, notes,
  web: 'web.zip', webSha256: sha(zipBytes), webSig: readFileSync(join(B, 'web.sig')).toString('base64'),
  apk: 'Schakel.apk', apkVersion: newApk ? name : prev?.apkVersion ?? name, nativeHash,
};
if (proef) {
  writeFileSync(join(B, 'update.json'), JSON.stringify(update, null, 2) + '\n');
  console.log('app: proef klaar in ' + B + ' (gepubliceerde bestanden onaangeroerd)');
} else {
  mkdirSync('app', { recursive: true });
  copyFileSync(zip, 'app/web.zip');
  if (newApk) copyFileSync('build/app/Schakel.apk', 'app/Schakel.apk');
  writeFileSync('app/update.json', JSON.stringify(update, null, 2) + '\n');
  console.log('app: uitgebracht als ' + name + ' (web.zip ' + zipBytes.length + ' bytes' + (newApk ? ', nieuwe APK' : '') + ')');
}
