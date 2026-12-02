#!/usr/bin/env node
import readline from 'node:readline';
import os from 'node:os';
import path from 'node:path';
import { CheckpadStore } from './store.js';

const dataDir = process.env.CHECKPAD_DATA_DIR || path.join(os.homedir(), '.config', 'Checkpad');
const store = new CheckpadStore(dataDir);

const TOOLS = [
  { name: 'list_notes', description: 'List all Checkpad notes', inputSchema: { type: 'object', properties: {} } },
  { name: 'create_note', description: 'Create a new Checkpad note', inputSchema: { type: 'object', properties: { title: { type: 'string' }, content: { type: 'string' } }, required: ['title', 'content'] } },
  { name: 'list_tasks', description: 'List all Checkpad checklist tasks', inputSchema: { type: 'object', properties: {} } },
  { name: 'add_task', description: 'Add a checklist task', inputSchema: { type: 'object', properties: { text: { type: 'string' }, priority: { type: 'string' } }, required: ['text'] } },
];

export async function handleMcpRequest(req, activeStore = store) {
  await activeStore.load();
  if (req.method === 'initialize') {
    return { jsonrpc: '2.0', id: req.id, result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'checkpad-mcp', version: '2.0.0' } } };
  }
  if (req.method === 'tools/list') {
    return { jsonrpc: '2.0', id: req.id, result: { tools: TOOLS } };
  }
  if (req.method === 'tools/call') {
    const { name, arguments: args = {} } = req.params || {};
    let out;
    if (name === 'list_notes') out = activeStore.data.notes;
    else if (name === 'create_note') { out = activeStore.upsertNote(args); await activeStore.save(); }
    else if (name === 'list_tasks') out = activeStore.data.checklists;
    else if (name === 'add_task') { out = activeStore.addTask(args); await activeStore.save(); }
    else return { jsonrpc: '2.0', id: req.id, error: { code: -32601, message: `Unknown tool: ${name}` } };
    return { jsonrpc: '2.0', id: req.id, result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] } };
  }
  return { jsonrpc: '2.0', id: req.id, error: { code: -32601, message: `Unknown method: ${req.method}` } };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', async (line) => {
    if (!line.trim()) return;
    try {
      const res = await handleMcpRequest(JSON.parse(line));
      if (res.id !== undefined) process.stdout.write(JSON.stringify(res) + '\n');
    } catch (err) {
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: err.message } }) + '\n');
    }
  });
}
