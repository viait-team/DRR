#!/usr/bin/env node
/**
 * Zero-dependency conformance linter for DRR skills and multi-client plugin manifests.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = path.join(ROOT, 'skills');
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MANIFEST_PATHS = [
  'plugin.json',
  '.agents/plugins/marketplace.json',
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
];

const errors = [];
const warnings = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

function parseFrontmatter(text) {
  if (!text.startsWith('---')) throw new Error('missing frontmatter');
  const end = text.indexOf('\n---', 3);
  if (end < 0) throw new Error('unterminated frontmatter');
  const raw = text.slice(3, end).split(/\r?\n/);
  const body = text.slice(end + 4).trim();
  const meta = {};
  let parent = null;
  for (const line of raw) {
    if (!line.trim()) continue;
    const isIndented = /^\s+/.test(line);
    if (isIndented && parent) {
      const m = line.trim().match(/^([A-Za-z0-9_.-]+):\s*(.*)$/);
      if (m) meta[parent][m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
      continue;
    }
    parent = null;
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) continue;
    const [, k, v] = m;
    if (v === '') {
      parent = k;
      meta[k] = {};
    } else {
      meta[k] = v.trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
    }
  }
  return { meta, body };
}

function lintSkills() {
  if (!fs.existsSync(SKILLS_DIR)) {
    fail('Missing skills/ directory.');
    return;
  }
  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true }).filter((e) => e.isDirectory());
  if (entries.length === 0) fail('No skill folders found under skills/.');

  for (const entry of entries) {
    const skillDir = path.join(SKILLS_DIR, entry.name);
    const skillFile = path.join(skillDir, 'SKILL.md');
    if (!fs.existsSync(skillFile)) {
      fail(`skills/${entry.name}: missing SKILL.md`);
      continue;
    }
    const text = fs.readFileSync(skillFile, 'utf8');
    const lineCount = text.split(/\r?\n/).length;
    if (lineCount > 500) fail(`skills/${entry.name}/SKILL.md: ${lineCount} lines (limit 500)`);

    let parsed;
    try {
      parsed = parseFrontmatter(text);
    } catch (err) {
      fail(`skills/${entry.name}/SKILL.md: ${err.message}`);
      continue;
    }

    const { name, description } = parsed.meta;
    if (!name || !NAME_RE.test(name) || name.length > 64) {
      fail(`skills/${entry.name}/SKILL.md: invalid name "${name}"`);
    } else if (name !== entry.name) {
      fail(`skills/${entry.name}/SKILL.md: name "${name}" does not match folder "${entry.name}"`);
    }
    if (!description || typeof description !== 'string') {
      fail(`skills/${entry.name}/SKILL.md: missing description`);
    } else {
      if (description.length > 500) {
        fail(`skills/${entry.name}/SKILL.md: description ${description.length} chars (limit 500)`);
      }
      if (!/do not use/i.test(description)) {
        warn(`skills/${entry.name}/SKILL.md: description has no negative trigger ("Do not use...")`);
      }
    }

    const refs = parsed.body.matchAll(/\breferences\/[A-Za-z0-9._/-]+/g);
    const resolvedRoot = path.resolve(skillDir);
    for (const m of refs) {
      const rel = m[0].replace(/[.,;:)`'"]+$/, '');
      const target = path.resolve(resolvedRoot, rel);
      if (target !== resolvedRoot && !target.startsWith(resolvedRoot + path.sep)) {
        fail(`skills/${entry.name}/SKILL.md: reference escapes skill root: ${rel}`);
      } else if (!fs.existsSync(target)) {
        fail(`skills/${entry.name}/SKILL.md: missing referenced file: ${rel}`);
      } else if (rel.split('/').length > 2) {
        warn(`skills/${entry.name}/SKILL.md: nested reference depth > 1: ${rel}`);
      }
    }
  }
}

function lintManifests() {
  const rootManifestPath = path.join(ROOT, 'plugin.json');
  if (!fs.existsSync(rootManifestPath)) {
    fail('Missing root plugin.json');
    return;
  }
  let rootVersion;
  let rootName;
  try {
    const rootJson = JSON.parse(fs.readFileSync(rootManifestPath, 'utf8'));
    rootVersion = rootJson.version;
    rootName = rootJson.name;
  } catch (err) {
    fail(`Invalid plugin.json: ${err.message}`);
    return;
  }

  for (const rel of MANIFEST_PATHS) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      fail(`Missing manifest: ${rel}`);
      continue;
    }
    let obj;
    try {
      obj = JSON.parse(fs.readFileSync(abs, 'utf8'));
    } catch (err) {
      fail(`Invalid JSON in ${rel}: ${err.message}`);
      continue;
    }
    const ver = obj.version || obj.metadata?.version || obj.plugins?.[0]?.version;
    if (ver !== rootVersion) {
      fail(`${rel}: version "${ver}" does not match plugin.json "${rootVersion}"`);
    }
    if (obj.name !== rootName) {
      fail(`${rel}: name "${obj.name}" does not match plugin.json "${rootName}"`);
    }
  }
}

lintSkills();
lintManifests();

for (const w of warnings) console.warn(`WARN: ${w}`);
if (errors.length > 0) {
  for (const e of errors) console.error(`ERROR: ${e}`);
  process.exit(1);
}
console.log(`OK: All skills and ${MANIFEST_PATHS.length} plugin manifests passed lint.`);
