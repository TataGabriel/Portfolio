import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };

const server = createServer(async (req, res) => {
  if (req.url === '/api/contact' && req.method === 'POST') {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const body = JSON.parse(raw || '{}');
    if (!body.name || !body.email || !body.message) { res.writeHead(400, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: 'Missing fields' })); return; }
    if (process.env.CONTACT_ENDPOINT) {
      const response = await fetch(process.env.CONTACT_ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      res.writeHead(response.ok ? 200 : 502, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ok: response.ok })); return;
    }
    res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ok: true, mode: 'demo', message: 'Configure CONTACT_ENDPOINT for live delivery.' })); return;
  }
  const requested = normalize((req.url || '/').split('?')[0]).replace(/^\/+/, '');
  const file = join(root, requested && !requested.includes('..') ? requested : 'index.html');
  try { const data = await readFile(file); res.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' }); res.end(data); }
  catch { const data = await readFile(join(root, 'index.html')); res.writeHead(200, { 'content-type': 'text/html' }); res.end(data); }
});
server.listen(Number(process.env.PORT || 3000), '0.0.0.0');
