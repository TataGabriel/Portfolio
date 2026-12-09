import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const contactApi: Plugin = {
  name: 'signalfolio-contact-api',
  configureServer(server) {
    server.middlewares.use('/api/contact', async (req, res) => {
      if (req.method !== 'POST') { res.statusCode = 405; res.end('Method not allowed'); return; }
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const payload = JSON.parse(raw || '{}');
      if (!payload.name || !payload.email || !payload.message) { res.statusCode = 400; res.end(JSON.stringify({ error: 'Missing fields' })); return; }
      if (process.env.CONTACT_ENDPOINT) {
        const response = await fetch(process.env.CONTACT_ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
        res.statusCode = response.ok ? 200 : 502;
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify({ ok: response.ok }));
        return;
      }
      res.statusCode = 200;
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ ok: true, mode: 'demo', message: 'Configure CONTACT_ENDPOINT for live delivery.' }));
    });
  },
};

export default defineConfig({ server: { port: 3000 }, plugins: [react(), contactApi] });
