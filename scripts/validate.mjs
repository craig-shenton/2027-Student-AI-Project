import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { appendFileSync, rmSync } from 'node:fs';
import stylelint from 'stylelint';

const output = 'test-results/validation';
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
const results = [];

function execute(args, env = {}) {
  const run = spawnSync(process.execPath, args, {
    env: { ...process.env, ...env }, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
    timeout: 180_000,
  });
  if (run.stderr) process.stderr.write(run.stderr);
  if (run.error) throw run.error;
  return run;
}

async function suite(name, check) {
  const start = Date.now();
  let result;
  try {
    result = await check();
  } catch (error) {
    result = { status: 'failed', detail: error.message };
  }
  const row = { name, ...result, seconds: (Date.now() - start) / 1000 };
  results.push(row);
  console.log(name, row.status, row.detail, row.seconds, 'seconds');
  if (row.status === 'failed') process.exitCode = 1;
  if (process.env.GITHUB_STEP_SUMMARY) {
    const lines = [`### ${name} · ${row.status}`, '', '```text', row.detail, ...(row.evidence ?? []), '```', `${row.seconds}s`, ''];
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
  }
  writeFileSync(join(output, 'results.json'), JSON.stringify(results, null, 2));
}

await suite('HTTP', () => {
  const run = execute(['--test', '--test-reporter=tap']);
  process.stdout.write(run.stdout);
  const count = key => Number(run.stdout.match(new RegExp('^# ' + key + ' (\\d+)$', 'm'))?.[1] ?? 0);
  const passed = count('pass');
  const skipped = count('skipped') + count('todo');
  return {
    status: run.status === 0 && passed > 0 && !skipped ? 'passed' : 'failed',
    detail: `${passed} passed, ${count('fail')} failed, ${skipped} skipped`,
  };
});

for (const project of ['browser', 'accessibility']) {
  await suite(project, () => {
    const run = execute(['node_modules/@playwright/test/cli.js', 'test', '--project', project], {
      VALIDATION_REPORT: project,
    });
    process.stdout.write(run.stdout);
    if (run.status === null) throw new Error('Browser process interrupted');
    const report = JSON.parse(readFileSync(join(output, project + '.json'), 'utf8'));
    const { expected, unexpected, skipped, flaky } = report.stats;
    const evidence = run.stdout.split('\n').filter(line =>
      line.startsWith('axe-core ·') || /^  [a-z-]+: \[/.test(line) || line.includes(' › ')
    );
    return {
      evidence,
      status: run.status === 0 && expected > 0 && !skipped && !flaky && !unexpected ? 'passed' : 'failed',
      detail: `${expected} expected, ${unexpected} unexpected, ${skipped} skipped, ${flaky} flaky`,
    };
  });
}

await suite('CSS', async () => {
  const report = await stylelint.lint({ files: 'app/**/*.css', allowEmptyInput: true });
  const files = report.results.filter(file => !file.ignored);
  for (const file of files) {
    for (const warning of file.warnings) console.log(file.source, warning.line, warning.text);
  }
  const status = report.errored ? 'failed' : files.length ? 'passed' : 'no input';
  return { status, detail: `${files.length} files` };
});
