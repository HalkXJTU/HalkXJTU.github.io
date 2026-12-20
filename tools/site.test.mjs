import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => readFileSync(join(root, name), 'utf8');

test('the complete photographic index and its responsive sources ship together', () => {
  const files = readdirSync(join(root, 'photos'));
  const index = read('index/index.html');
  const groups = new Set(files.map(name => name.split('-').slice(0, 2).join('-')));
  assert.equal(groups.size, 94);
  for (const id of groups) {
    for (const format of ['avif', 'webp']) for (const width of [640, 1280, 1920]) {
      const file = id + '-' + width + '.' + format;
      assert.ok(files.includes(file), file);
      assert.ok(index.includes('/photos/' + file), 'Index is missing ' + file);
    }
  }
});

test('public pages and the academic section have local files for every link and source', () => {
  const pages = ['index.html','legacy.html','404.html'];
  for (const section of ['photography','research','design','index','about','contact','archive','zh','en','series','academic']) {
    for (const child of readdirSync(join(root,section), {recursive:true})) {
      if (child.endsWith('.html')) pages.push(join(section, child).replaceAll('\\', '/'));
    }
  }
  for (const file of pages) {
    const page = read(file);
    const base = new URL(file, 'https://halkxjtu.github.io/');
    for (const [,url] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const target = new URL(url.replaceAll('&amp;', '&'), base);
      if (target.origin !== base.origin) continue;
      const local = join(root, target.pathname, target.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync(local), file + ' points to ' + relative(root, local));
    }
    assert.ok(!page.includes('halkstudio.kkwanfy.chatgpt.site'), 'Public navigation must remain on this site.');
  }
});

test('keep the public entry independent of the invitation gate', () => {
  const home = read('index.html');
  assert.ok(home.includes('href="/photography/"'));
  assert.ok(home.includes('href="/academic/'));
  assert.ok(!home.includes('id="gate-password"'));
  const gate = read('academic/index.html');
  assert.equal(gate, read('academic/legacy.html'));
  assert.ok(gate.includes('id="gate-password"') && gate.includes('ahe-15-1920'));
  assert.ok(!gate.includes('class="profile-sidebar"'));
  const cfg = JSON.parse(read('academic/gate-config.json'));
  const grants = JSON.parse(read('academic/invitation-grants.json'));
  assert.equal(grants.release, cfg.id);
  assert.ok(Object.keys(grants.grants).length > 0);
  assert.ok(existsSync(join(root,'academic/vault/manifest.bin')));
  assert.ok(!existsSync(join(root,'academic/assets/profile.jpg')));
  assert.ok(!existsSync(join(root,'academic/operator.json')));
  assert.ok(!existsSync(join(root,'academic/office.sqlite3')));
  assert.equal(new URL(cfg.statsEndpoint).pathname, '/access/visits');
});
