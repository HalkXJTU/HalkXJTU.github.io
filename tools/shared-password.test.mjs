import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createCipheriv, randomBytes } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

test('shared password is release-specific, optional and independent of the invitation pool', async t => {
  const root = mkdtempSync(join(tmpdir(), 'academic-shared-'));
  const files = ['tools/shared-password.mjs', 'tools/access-paths.mjs', 'academic/vault/manifest.bin', 'academic/gate-config.json'];
  for (const sub of ['tools', 'academic', 'academic/vault', 'private']) mkdirSync(join(root, sub));
  const id = randomBytes(12).toString('hex');
  const releaseFile = 'private/' + id + '.json';
  t.after(() => {
    for (const f of [...files, releaseFile]) unlinkSync(join(root, f));
    for (const sub of ['tools', 'academic/vault', 'academic', 'private']) rmdirSync(join(root, sub));
    rmdirSync(root);
  });
  for (const f of files.slice(0, 2)) copyFileSync(new URL('../' + f, import.meta.url), join(root, f));
  const key = randomBytes(32);
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update('{}'), cipher.final(), cipher.getAuthTag()]);
  writeFileSync(join(root, 'academic/vault/manifest.bin'), encrypted);
  const settings = { id, manifestIv: iv.toString('base64'), inviteGrants: 'invitation-grants.json',
    statsEndpoint: 'https://example.invalid/access/visits' };
  const gate = join(root, 'academic/gate-config.json');
  writeFileSync(gate, JSON.stringify(settings) + '\r\n');
  const run = (op, input = '') => spawnSync(process.execPath, [files[0], op], {
    cwd: root, env: { ...process.env, SITE_RELEASE_DIR: join(root, 'private') },
    input, encoding: 'utf8', windowsHide: true
  });
  const release = secret => writeFileSync(join(root, releaseFile), JSON.stringify({ id, key: secret.toString('base64') }));
  const password = randomBytes(9).toString('hex');
  release(randomBytes(32));
  assert.notEqual(run('set', password).status, 0);
  assert.deepEqual(JSON.parse(readFileSync(gate)), settings);
  release(key);
  assert.notEqual(run('set', '').status, 0);
  const reply = run('set', password + '\r\n');
  assert.equal(reply.status, 0);
  const raw = readFileSync(gate, 'utf8');
  assert(raw.endsWith('\r\n'));
  for (const secret of [password, key.toString('base64')]) {
    assert(!(reply.stdout + reply.stderr + raw).includes(secret));
  }
  const { sharedPassword: grant, ...rest } = JSON.parse(raw);
  assert.deepEqual(rest, settings);
  const input = await crypto.subtle.importKey('raw', Buffer.from(password), 'PBKDF2', false, ['deriveKey']);
  const kek = await crypto.subtle.deriveKey({
    name: 'PBKDF2', salt: Buffer.from(grant.salt, 'base64'), iterations: 1_000_000, hash: 'SHA-256'
  }, input, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const open = releaseId => crypto.subtle.decrypt({
    name: 'AES-GCM', iv: Buffer.from(grant.iv, 'base64'),
    additionalData: Buffer.from('homepage:shared:v1:' + releaseId)
  }, kek, Buffer.from(grant.wrapped, 'base64'));
  assert.deepEqual(Buffer.from(await open(id)), key);
  await assert.rejects(open('different-release'));
  assert.equal(run('set', password).status, 0);
  assert.notEqual(JSON.parse(readFileSync(gate)).sharedPassword.salt, grant.salt);
  assert.equal(run('remove').status, 0);
  assert.deepEqual(JSON.parse(readFileSync(gate)), settings);
});
