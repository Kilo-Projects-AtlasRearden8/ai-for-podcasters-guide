import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(process.cwd());

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return existsSync(join(ROOT, rel));
}

test('idea.md exists with VERDICT: BUILD', () => {
  const content = read('idea.md');
  assert.ok(content.includes('VERDICT: BUILD'), 'idea.md must contain VERDICT: BUILD');
});

test('LICENSE exists with exact copyright line', () => {
  assert.ok(exists('LICENSE'), 'LICENSE must exist');
  const content = read('LICENSE');
  assert.ok(
    content.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must contain exact copyright line'
  );
});

test('README exists with Usage section and copy-paste commands', () => {
  assert.ok(exists('README.md'), 'README.md must exist');
  const content = read('README.md');
  assert.ok(/^## Usage/m.test(content), 'README must have a Usage section');
  assert.ok(content.includes('```'), 'README must contain copy-paste code blocks');
  assert.ok(
    content.includes('Asdale Dynamics, LLC'),
    'README must credit Asdale Dynamics, LLC'
  );
});

test('docs directory has at least 3 markdown files', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  assert.ok(docs.length >= 3, `expected >= 3 doc files, found ${docs.length}`);
});

test('docs total word count is at least 3000', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  let total = 0;
  for (const f of docs) {
    const text = read(`docs/${f}`);
    total += text.split(/\s+/).filter((w) => w.length > 0).length;
  }
  assert.ok(total >= 3000, `expected >= 3000 words, found ${total}`);
});

test('no stubs, TODOs, or placeholder content in docs', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  const singleWordMarkers = ['TODO', 'FIXME', 'XXX', 'PLACEHOLDER', 'TBD', 'STUB'];
  const phraseMarkers = ['Lorem ipsum', 'TBD'];
  for (const f of docs) {
    const text = read(`docs/${f}`);
    for (const m of singleWordMarkers) {
      assert.ok(
        !new RegExp(`\\b${m}\\b`, 'i').test(text),
        `${f} contains stub marker: ${m}`
      );
    }
    for (const m of phraseMarkers) {
      assert.ok(
        !new RegExp(m, 'i').test(text),
        `${f} contains stub marker: ${m}`
      );
    }
  }
});

test('static directory exists with HTML files', () => {
  const files = readdirSync(join(ROOT, 'static')).filter((f) => f.endsWith('.html'));
  assert.ok(files.length >= 1, 'static/ must contain at least one HTML file');
  assert.ok(exists('static/index.html'), 'static/index.html must exist');
});

test('HTML internal links resolve to existing files', () => {
  const htmlFiles = readdirSync(join(ROOT, 'static')).filter((f) => f.endsWith('.html'));
  const linkRegex = /href="([^"]+)"/g;
  for (const f of htmlFiles) {
    const html = read(`static/${f}`);
    let match;
    while ((match = linkRegex.exec(html)) !== null) {
      const href = match[1];
      // Skip absolute URLs and anchors
      if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) {
        continue;
      }
      // Resolve relative to the HTML file's directory
      const resolved = resolve(join(ROOT, 'static', f), '..', href);
      const normalized = resolved.startsWith(ROOT + '/') ? resolved.slice(ROOT.length + 1) : resolved;
      assert.ok(
        exists(normalized),
        `broken link in ${f}: ${href} -> ${normalized}`
      );
    }
  }
});

test('HTML files credit Asdale Dynamics, LLC', () => {
  const htmlFiles = readdirSync(join(ROOT, 'static')).filter((f) => f.endsWith('.html'));
  for (const f of htmlFiles) {
    const html = read(`static/${f}`);
    assert.ok(
      html.includes('Asdale Dynamics, LLC'),
      `${f} must credit Asdale Dynamics, LLC`
    );
  }
});

test('HTML files contain MIT copyright line', () => {
  const htmlFiles = readdirSync(join(ROOT, 'static')).filter((f) => f.endsWith('.html'));
  for (const f of htmlFiles) {
    const html = read(`static/${f}`);
    assert.ok(
      html.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
      `${f} must contain MIT copyright line`
    );
  }
});

test('no secrets or API keys in repo text files', () => {
  const secrets = ['sk-', 'akia', 'ghp_', 'api_key', 'api-secret', 'access_token'];
  const files = [
    'README.md', 'LICENSE', 'idea.md', 'STATUS.md',
    ...readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`),
    ...readdirSync(join(ROOT, 'static')).filter((f) => f.endsWith('.html')).map((f) => `static/${f}`),
  ];
  for (const rel of files) {
    const text = read(rel).toLowerCase();
    for (const s of secrets) {
      assert.ok(!text.includes(s), `${rel} contains possible secret: ${s}`);
    }
  }
});
