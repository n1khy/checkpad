import http from 'node:http';

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => { raw += c; });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

/**
 * Start a lightweight local-only HTTP REST API for Checkpad notes and checklists.
 */
export function startApiServer(store, port = 4173) {
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);
    try {
      if (req.method === 'GET' && url.pathname === '/api/health') {
        return sendJson(res, 200, { ok: true, notes: store.data.notes.length, tasks: store.data.checklists.length });
      }
      if (req.method === 'GET' && url.pathname === '/api/notes') {
        return sendJson(res, 200, store.data.notes);
      }
      if (req.method === 'POST' && url.pathname === '/api/notes') {
        const body = await readBody(req);
        const note = store.upsertNote(body);
        await store.save();
        return sendJson(res, 201, note);
      }
      if (req.method === 'GET' && url.pathname === '/api/tasks') {
        return sendJson(res, 200, store.data.checklists);
      }
      if (req.method === 'POST' && url.pathname === '/api/tasks') {
        const body = await readBody(req);
        const tasks = store.addTask(body);
        await store.save();
        return sendJson(res, 201, tasks);
      }
      return sendJson(res, 404, { error: 'Not found' });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)));
}
