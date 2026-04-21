import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createChatReply, loadRuntimeConfig, readJsonBody } from './chat-api.mjs';

function rahmatChatApiPlugin() {
  const runtimeConfig = loadRuntimeConfig(process.cwd());

  return {
    name: 'rahmat-chat-api',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = (request.url || '').split('?')[0];

        if (pathname !== '/api/chat') {
          next();
          return;
        }

        if (request.method === 'OPTIONS') {
          response.statusCode = 204;
          response.end();
          return;
        }

        if (request.method !== 'POST') {
          response.statusCode = 405;
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.end(JSON.stringify({ error: 'Method not allowed.' }));
          return;
        }

        try {
          const body = await readJsonBody(request);
          const result = await createChatReply(body, runtimeConfig);
          response.statusCode = result.statusCode;
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.end(JSON.stringify(result.data));
        } catch (error) {
          response.statusCode = 500;
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.end(
            JSON.stringify({
              error:
                'The chatbot could not respond right now. Please try again or continue on WhatsApp at +91 79839 00475.',
            }),
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), rahmatChatApiPlugin()],
});
