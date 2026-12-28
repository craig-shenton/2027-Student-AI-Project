import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { chromium } from '@playwright/test';

const cli = new URL('../node_modules/@playwright/mcp/cli.js', import.meta.url);
const server = spawn(process.execPath, [
  fileURLToPath(cli),
  '--browser', 'chromium',
  '--executable-path', chromium.executablePath(),
  '--headless',
  '--isolated',
  '--allowed-origins', 'http://127.0.0.1:3000;http://127.0.0.1:3107',
], { stdio: 'inherit' });

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.kill(signal));
}
server.on('exit', (code) => {
  process.exitCode = code ?? 1;
});
