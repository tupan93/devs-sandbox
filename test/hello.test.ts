import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

test('prints Hello, world! when run', () => {
  const entrypoint = fileURLToPath(new URL('../src/index.ts', import.meta.url));
  const output = execFileSync(process.execPath, [entrypoint], { encoding: 'utf8' });
  assert.equal(output, 'Hello, world!\n');
});
