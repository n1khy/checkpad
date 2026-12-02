import test from 'node:test';
import assert from 'node:assert/strict';
import { runAiAssist } from '../src/ai.js';

test('runAiAssist requires an API key', async () => {
  await assert.rejects(() => runAiAssist({ provider: 'openai', apiKey: '', action: 'improve', text: 'hi' }), /API key is required/);
});

test('runAiAssist formats OpenAI request and extracts response', async () => {
  const mockFetch = async () => ({
    ok: true,
    json: async () => ({ choices: [{ message: { content: 'Polished text.' } }] }),
  });
  const out = await runAiAssist({ provider: 'openai', apiKey: 'sk-test', action: 'improve', text: 'raw' }, mockFetch);
  assert.equal(out, 'Polished text.');
});
