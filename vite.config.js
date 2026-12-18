import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  process.env.ANTHROPIC_API_KEY ||= env.ANTHROPIC_API_KEY;
  process.env.ANTHROPIC_MODEL ||= env.ANTHROPIC_MODEL;
  process.env.ALLOWED_ORIGIN ||= env.ALLOWED_ORIGIN;

  return {
    plugins: [react(), chatApi()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      // Bind the IPv6 wildcard so Windows accepts both 127.0.0.1 and ::1.
      // The default "localhost" listen is ::1 only, which refuses IPv4 browsers.
      host: '::',
      port: 5173,
      strictPort: true,
    },
  };
});

function chatApi() {
  return {
    name: 'chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const { webHandler } = await server.ssrLoadModule('/api/chat.js');
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const raw = Buffer.concat(chunks).toString('utf8');
          const request = new Request(`http://${req.headers.host || 'localhost'}${req.url}`, {
            method: req.method,
            headers: req.headers,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : raw,
          });
          const response = await webHandler(request);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => {
            res.setHeader(key, value);
          });
          if (!response.body) {
            res.end();
            return;
          }
          const reader = response.body.getReader();
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            res.write(Buffer.from(value));
          }
          res.end();
        } catch (error) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'unavailable', detail: String(error?.message || error) }));
        }
      });
    },
  };
}
