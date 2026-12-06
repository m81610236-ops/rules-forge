#!/usr/bin/env node
import { readFile, lstat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const targets = ['AGENTS.md', 'CLAUDE.md', '.cursor/rules/forge.mdc'];
const pairs = [
  ['tests', /^(?:[-*]\s+)?(?:always|must) run (?:the )?tests[.!]?$/i, /^(?:[-*]\s+)?(?:never|do not) run (?:the )?tests[.!]?$/i],
  ['commits', /^(?:[-*]\s+)?(?:always|must) commit (?:all )?changes[.!]?$/i, /^(?:[-*]\s+)?(?:never|do not) commit (?:all )?changes[.!]?$/i],
  ['network', /^(?:[-*]\s+)?(?:always|must) use (?:the )?network[.!]?$/i, /^(?:[-*]\s+)?(?:never|do not) use (?:the )?network[.!]?$/i],
];
const maxBytes = 256 * 1024;

export async function audit(root) {
  const files = [], diagnostics = [], rules = [];
  for (const file of targets) {
    // Refuse symlinks in path components; only inspect known local files.
    const parts = file.split('/');
    let path = resolve(root);
    let absent = false;
    for (const part of parts) {
      path = join(path, part);
      let info;
      try { info = await lstat(path); } catch (e) {
        if (e.code === 'ENOENT') { absent = true; break; }
        throw e;
      }
      if (info.isSymbolicLink()) {
        diagnostics.push({ code: 'SYMLINK_SKIPPED', severity: 'warning', file });
        absent = true; break;
      }
      if (part === parts.at(-1) && (!info.isFile() || info.size > maxBytes)) {
        diagnostics.push({ code: 'UNSUPPORTED_FILE', severity: 'warning', file });
        absent = true; break;
      }
    }
    if (absent) continue;
    const source = await readFile(path, 'utf8');
    files.push(file);
    if (!source.trim()) diagnostics.push({ code: 'EMPTY_FILE', severity: 'warning', file });
    let fence = null;
    source.split(/\r?\n/).forEach((raw, index) => {
      const line = raw.trim();
      const marker = line.match(/^(`{3,}|~{3,})/);
      if (marker) {
        if (!fence) fence = marker[1];
        else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && /^(`{3,}|~{3,})\s*$/.test(line)) fence = null;
        return;
      }
      if (fence) return;
      for (const [topic, yes, no] of pairs) {
        const polarity = yes.test(line) ? 1 : no.test(line) ? -1 : 0;
        if (polarity) rules.push({ topic, polarity, file, line: index + 1 });
      }
    });
  }
  for (const [topic] of pairs) {
    const positive = rules.filter(r => r.topic === topic && r.polarity === 1);
    const negative = rules.filter(r => r.topic === topic && r.polarity === -1);
    if (positive.length && negative.length) diagnostics.push({
      code: 'POSSIBLE_CONFLICT', severity: 'warning', topic,
      locations: [...positive, ...negative].map(({file, line}) => ({file, line}))
    });
  }
  return { schemaVersion: 1, files, diagnostics };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    if (args.some(a => a.startsWith('-')) || args.length > 1) throw Error('Usage: node bin/audit.js [project-directory]');
    const root = resolve(args[0] ?? '.');
    if (!(await lstat(root)).isDirectory()) throw Error('Project must be a directory');
    const report = await audit(root);
    console.log(JSON.stringify(report, null, 2));
    if (report.diagnostics.length) process.exitCode = 1;
  } catch (e) {
    console.error(e.message);
    process.exitCode = 2;
  }
}
