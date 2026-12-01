#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const proxy = require.resolve('mcp-remote/dist/proxy.js');

const args = process.argv.slice(2);
const publicOnly = args.includes('--public');
const passThrough = args.filter((arg) => arg !== '--public');
const url =
  process.env.DOCKFLOW_MCP_URL ??
  (publicOnly ? 'https://mcp.dockflow.com/public/mcp' : 'https://mcp.dockflow.com/mcp');

const child = spawn(process.execPath, [proxy, url, ...passThrough], { stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('exit', (code, signal) => process.exit(signal ? 1 : (code ?? 1)));
