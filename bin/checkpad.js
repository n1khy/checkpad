#!/usr/bin/env node
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

if (process.argv.includes('--mcp')) {
  await import(path.join(rootDir, 'src', 'mcp.js'));
} else {
  const electronBin = path.join(rootDir, 'node_modules', '.bin', process.platform === 'win32' ? 'electron.cmd' : 'electron');
  const child = spawn(electronBin, [rootDir], { stdio: 'inherit', detached: false });
  child.on('exit', (code) => process.exit(code ?? 0));
}
