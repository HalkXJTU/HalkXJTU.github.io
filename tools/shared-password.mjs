// Run locally, in the release workspace. No individual invitation is issued or read.
import { createCipheriv, createDecipheriv, pbkdf2Sync, randomBytes, randomUUID } from 'node:crypto';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { privateReleaseDir } from './access-paths.mjs';

const root = fileURLToPath(new URL('../academic/', import.meta.url));
const filename = join(root, 'gate-config.json');
const source = readFileSync(filename, 'utf8');
const config = JSON.parse(source);
const command = process.argv[2];
if (!['set', 'remove'].includes(command) || process.argv.length !== 3) {
  throw new Error('Use set with a password on stdin, or remove. Never pass the password as an argument.');
}

if (command === 'remove') {
  delete config.sharedPassword;
} else {
  if (process.stdin.isTTY) throw new Error('Supply the password through a private stdin pipe.');
  const password = readFileSync(0, 'utf8').trim();
  if (!/^[A-Za-z0-9]{6,64}$/.test(password)) throw new Error('Use 6–64 letters or digits.');
  if (!/^[a-f0-9]{24}$/.test(config.id)) throw new Error('Invalid release ID.');
  const release = JSON.parse(readFileSync(join(privateReleaseDir, config.id + '.json'), 'utf8'));
  const contentKey = Buffer.from(release.key, 'base64');
  if (release.id !== config.id || contentKey.length !== 32) throw new Error('Release mismatch.');

  // Authenticate the existing manifest before wrapping the key for this release.
  const manifest = readFileSync(join(root, 'vault', 'manifest.bin'));
  const check = createDecipheriv('aes-256-gcm', contentKey, Buffer.from(config.manifestIv, 'base64'));
  check.setAuthTag(manifest.subarray(-16));
  check.update(manifest.subarray(0, -16)).fill(0);
  check.final();

  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, 1_000_000, 32, 'sha256');
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from('homepage:shared:v1:' + config.id));
  const wrapped = Buffer.concat([cipher.update(contentKey), cipher.final(), cipher.getAuthTag()]);
  key.fill(0);
  contentKey.fill(0);
  config.sharedPassword = {
    version: 1, salt: salt.toString('base64'), iv: iv.toString('base64'), wrapped: wrapped.toString('base64')
  };
}

const temp = filename + '.' + randomUUID() + '.tmp';
writeFileSync(temp, JSON.stringify(config) + (source.endsWith('\r\n') ? '\r\n' : '\n'), { flag: 'wx', mode: 0o600 });
renameSync(temp, filename);
console.log(command === 'set' ? 'Shared password enabled for this release.' : 'Shared password removed from this configuration.');
