import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const TEST_DIR = path.dirname(new URL(import.meta.url).pathname).replace(/\\/g, '/');
const ROOT = path.dirname(TEST_DIR).replace(/\\/g, '/');

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

test('idea.md exists with VERDICT: BUILD', () => {
  assert.ok(exists('idea.md'), 'idea.md missing');
  const content = fs.readFileSync(path.join(ROOT, 'idea.md'), 'utf8');
  assert.ok(content.includes('VERDICT: BUILD'), 'idea.md must end with VERDICT: BUILD');
  for (const label of ['Problem:', 'Who:', 'Today:', 'Alternatives:', 'Why this wins:']) {
    assert.ok(content.includes(label), `idea.md missing label: ${label}`);
  }
});

test('LICENSE has exact copyright line', () => {
  assert.ok(exists('LICENSE'), 'LICENSE missing');
  const content = fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8');
  assert.ok(content.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('README has Usage section with copy-paste commands', () => {
  assert.ok(exists('README.md'), 'README.md missing');
  const content = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert.ok(/^## Usage/m.test(content), 'README missing ## Usage section');
  assert.ok(content.includes('Ctrl+P'), 'README missing print command');
  assert.ok(content.includes('Asdale Dynamics, LLC'), 'README missing Asdale Dynamics credit');
});

test('all four markdown pages exist', () => {
  for (const file of [
    'pages/low-energy-task-list.md',
    'pages/brain-dump.md',
    'pages/body-doubling-card.md',
    'pages/rest-reminders.md',
  ]) {
    assert.ok(exists(file), `${file} missing`);
  }
});

test('all four printable HTML files exist', () => {
  for (const file of [
    'printable/low-energy-task-list.html',
    'printable/brain-dump.html',
    'printable/body-doubling-card.html',
    'printable/rest-reminders.html',
  ]) {
    assert.ok(exists(file), `${file} missing`);
  }
});

test('printable HTML files have title and print styles', () => {
  for (const file of [
    'printable/low-energy-task-list.html',
    'printable/brain-dump.html',
    'printable/body-doubling-card.html',
    'printable/rest-reminders.html',
  ]) {
    const content = fs.readFileSync(path.join(ROOT, file), 'utf8');
    assert.ok(/<title>.*<\/title>/.test(content), `${file} missing <title>`);
    assert.ok(content.includes('@media print'), `${file} missing @media print`);
    assert.ok(content.includes('Asdale Dynamics, LLC'), `${file} missing Asdale Dynamics credit`);
  }
});

test('no TODO or placeholder content in source files', () => {
  const check = (file) => {
    const content = fs.readFileSync(path.join(ROOT, file), 'utf8');
    assert.ok(!/\b(?:TODO|FIXME)\b|placeholder|lorem ipsum/i.test(content), `${file} contains stub/placeholder content`);
  };
  for (const file of [
    'README.md', 'LICENSE', 'idea.md',
    'pages/low-energy-task-list.md', 'pages/brain-dump.md',
    'pages/body-doubling-card.md', 'pages/rest-reminders.md',
    'printable/low-energy-task-list.html', 'printable/brain-dump.html',
    'printable/body-doubling-card.html', 'printable/rest-reminders.html',
  ]) {
    check(file);
  }
});
