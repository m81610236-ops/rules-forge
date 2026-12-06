import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { audit } from '../bin/audit.js';

async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'rules-forge-audit-'));
  t.after(() => rm(dir, {recursive:true, force:true}));
  return dir;
}
test('reports contradictory instructions with source locations', async t => {
  const dir = await fixture(t);
  await writeFile(join(dir,'AGENTS.md'), '# Rules\n- Always run tests.');
  await writeFile(join(dir,'CLAUDE.md'), 'Do not run tests.');
  const report = await audit(dir);
  assert.equal(report.diagnostics.length,1);
  assert.equal(report.diagnostics[0].code,'POSSIBLE_CONFLICT');
  assert.deepEqual(report.diagnostics[0].locations,[{file:'AGENTS.md',line:2},{file:'CLAUDE.md',line:1}]);
});
test('ignores fenced examples and accepts consistent instructions', async t => {
  const dir = await fixture(t);
  await writeFile(join(dir,'AGENTS.md'), 'Always run tests.\n~~~text\nNever run tests.\n~~~');
  await writeFile(join(dir,'CLAUDE.md'),'Always run tests.');
  assert.deepEqual((await audit(dir)).diagnostics,[]);
});
test('empty repository has no detected files', async t => {
  const dir = await fixture(t);
  assert.deepEqual(await audit(dir),{schemaVersion:1,files:[],diagnostics:[]});
});
test('empty instruction file is reported', async t => {
  const dir = await fixture(t);
  await writeFile(join(dir,'CLAUDE.md'),' ');
  assert.equal((await audit(dir)).diagnostics[0].code,'EMPTY_FILE');
});
test('skips symbolic links', {skip:process.platform==='win32'}, async t => {
  const dir = await fixture(t);
  await writeFile(join(dir,'other.md'),'Always run tests.');
  await symlink(join(dir,'other.md'),join(dir,'AGENTS.md'));
  const report=await audit(dir);
  assert.equal(report.diagnostics[0].code,'SYMLINK_SKIPPED');
  assert.deepEqual(report.files,[]);
});
