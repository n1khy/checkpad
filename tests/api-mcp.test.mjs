import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs/promises';
import { CheckpadStore } from '../src/store.js';
import { startApiServer } from '../src/api.js';
import { handleMcpRequest } from '../src/mcp.js';
import { runAiAssist } from '../src/ai.js';

test('REST API and MCP server expose notes and tasks', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'checkpad-api-'));
  const store = new CheckpadStore(tmpDir);
  await store.load();
  const server = await startApiServer(store, 0);
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'API Note', content: 'Created via REST' }),
    });
    assert.equal(res.status, 201);

    const mcpRes = await handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'list_notes', arguments: {} } }, store);
    const parsed = JSON.parse(mcpRes.result.content[0].text);
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].title, 'API Note');
  } finally {
    server.close();
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('runAiAssist supports LM Studio / lightweight local OpenAI-compatible endpoints without API key', async () => {
  const mockFetch = async (url) => {
    assert.ok(url.startsWith('http://127.0.0.1:1234/v1/chat/completions'));
    return { ok: true, json: async () => ({ choices: [{ message: { content: 'Local reply' } }] }) };
  };
  const out = await runAiAssist({ provider: 'lmstudio', action: 'improve', text: 'hi' }, mockFetch);
  assert.equal(out, 'Local reply');
});
