const PROMPTS = {
  improve: 'Improve clarity, flow, and tone of the following text. Return only the improved text:',
  grammar: 'Fix grammar, spelling, and punctuation. Return only the corrected text:',
  summarize: 'Summarize the following text into concise bullet points:',
  tasks: 'Extract actionable checklist tasks from the following text, one per line:',
};

/**
 * Call OpenAI, Anthropic, Gemini, LM Studio, or any lightweight local OpenAI-compatible server (e.g. llama-server).
 */
export async function runAiAssist({ provider, apiKey, baseUrl, model, action, text }, fetchImpl = fetch) {
  const isLocal = provider === 'lmstudio' || provider === 'local';
  if (!isLocal && !apiKey) throw new Error('API key is required');
  const instruction = PROMPTS[action] || PROMPTS.improve;
  const prompt = `${instruction}\n\n${text}`;

  if (isLocal) {
    const endpoint = (baseUrl || (provider === 'lmstudio' ? 'http://127.0.0.1:1234/v1' : 'http://127.0.0.1:8080/v1')).replace(/\/$/, '');
    const res = await fetchImpl(`${endpoint}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) },
      body: JSON.stringify({ model: model || 'local-model', messages: [{ role: 'user', content: prompt }] }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Local LLM request failed');
    return data.choices?.[0]?.message?.content?.trim() || '';
  }

  if (provider === 'openai') {
    const res = await fetchImpl('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'OpenAI request failed');
    return data.choices?.[0]?.message?.content?.trim() || '';
  }

  if (provider === 'anthropic') {
    const res = await fetchImpl('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({ model: 'claude-3-5-haiku-latest', max_tokens: 1024, messages: [{ role: 'user', content: prompt }] }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Anthropic request failed');
    return data.content?.[0]?.text?.trim() || '';
  }

  if (provider === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Gemini request failed');
    return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
  }

  throw new Error(`Unsupported AI provider: ${provider}`);
}
