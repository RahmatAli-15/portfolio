import { createServer } from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

import { createChatReply, loadRuntimeConfig, readJsonBody } from './chat-api.mjs';

const rootDir = process.cwd();
const distDir = resolve(rootDir, 'dist');
const runtimeConfig = loadRuntimeConfig(rootDir);
const isApiOnly = process.argv.includes('--api-only');
const port = Number(
  process.env.PORT ||
    runtimeConfig.env.PORT ||
    runtimeConfig.env.CHAT_API_PORT ||
    (isApiOnly ? 8787 : 3000),
);

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

const server = createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, corsHeaders());
    response.end();
    return;
  }

  if ((request.url || '').split('?')[0] === '/api/chat' && request.method === 'POST') {
    await handleChatRequest(request, response);
    return;
  }

  if (!isApiOnly) {
    await serveStatic(request, response);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`Rahmat portfolio server running on http://localhost:${port}`);
});

async function handleChatRequest(request, response) {
  try {
    const body = await readJsonBody(request);
    const result = await createChatReply(body, runtimeConfig);
    sendJson(response, result.statusCode, result.data);
  } catch (error) {
    sendJson(response, 500, {
      error:
        'The chatbot could not respond right now. Please try again or continue on WhatsApp at +91 79839 00475.',
    });
  }
}

async function serveStatic(request, response) {
  const safeUrl = (request.url || '/').split('?')[0];
  const requestedPath = safeUrl === '/' ? '/index.html' : safeUrl;
  const filePath = resolve(distDir, `.${requestedPath}`);

  if (existsSync(filePath)) {
    streamFile(filePath, response);
    return;
  }

  const indexPath = join(distDir, 'index.html');

  if (existsSync(indexPath)) {
    streamFile(indexPath, response);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('dist build not found. Run "npm run build" first.');
}

function streamFile(filePath, response) {
  const extension = extname(filePath).toLowerCase();
  const contentType = mimeTypes[extension] || 'application/octet-stream';
  response.writeHead(200, { 'Content-Type': contentType });
  createReadStream(filePath).pipe(response);
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...corsHeaders(),
  });
  response.end(JSON.stringify(data));
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}
