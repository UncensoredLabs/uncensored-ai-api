import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve(import.meta.dirname, '..');
const allowed = /^(README\.md|LICENSE|CONTRIBUTING\.md|SECURITY\.md|AGENTS\.md|package\.json|\.gitignore|assets\/banner\.svg|docs\/[a-z-]+\.md|examples\/(chat|stream)\.(py|ts)|scripts\/check\.mjs)$/;
let count = 0;
async function check(dir) {
  for (const entry of await readdir(resolve(root, dir), { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '__pycache__') continue;
    const path = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) { await check(path); continue; }
    assert(allowed.test(path), `Unexpected public file: ${path}`);
    const text = await readFile(resolve(root, path), 'utf8');
    assert(!/sk-(?:apixo|ua)-[A-Za-z0-9-]{12,}|re_[A-Za-z0-9_]{24,}|BEGIN (?:RSA |EC )?PRIVATE KEY/.test(text), `Possible credential in ${path}`);
    if (extname(path) === '.md') {
      for (const match of text.matchAll(/\]\(([^\s)]+)\)/g)) {
        if (/^(?:https?:|mailto:|#)/.test(match[1])) continue;
        const target = resolve(dirname(resolve(root, path)), match[1].split('#')[0]);
        assert(target.startsWith(root + '/') || target.startsWith(root + '\\'), `Link escapes repository: ${path}`);
        assert((await stat(target)).isFile(), `Broken link in ${path}: ${match[1]}`);
      }
    }
    count++;
  }
}
await check('');
console.log(`Checked ${count} public-only files and local Markdown links. No paid requests sent.`);
