const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8080;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2'
};

const BLOCKED_PREFIXES = ['/docs', '/server.js', '/package.json', '/.firebaserc', '/.gcloudignore', '/CONFIGURACION_PENDIENTE.md'];

function isBlocked(pathname) {
  const lower = pathname.toLowerCase();
  return BLOCKED_PREFIXES.some((prefix) => lower === prefix.toLowerCase() || lower.startsWith(prefix.toLowerCase() + '/'));
}

function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = ext === '.html' ? 'public, max-age=300' : 'public, max-age=86400';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Error interno al leer el recurso.');
      return;
    }
    res.writeHead(statusCode, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    res.end(content);
  });
}

function send404(res) {
  const notFoundPage = path.join(ROOT, '404.html');
  if (fs.existsSync(notFoundPage)) {
    sendFile(res, notFoundPage, 404);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Página no encontrada');
  }
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Método no permitido');
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  } catch (_) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Solicitud inválida');
    return;
  }

  let pathname = decodeURIComponent(parsedUrl.pathname);
  if (isBlocked(pathname)) {
    send404(res);
    return;
  }

  const normalized = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  let candidate = path.join(ROOT, normalized);

  if (!candidate.startsWith(ROOT)) {
    send404(res);
    return;
  }

  fs.stat(candidate, (err, stats) => {
    if (!err && stats.isDirectory()) {
      if (!pathname.endsWith('/')) {
        const qs = parsedUrl.search || '';
        res.writeHead(301, { Location: `${pathname}/${qs}` });
        res.end();
        return;
      }
      const indexFile = path.join(candidate, 'index.html');
      if (fs.existsSync(indexFile)) {
        sendFile(res, indexFile, 200);
        return;
      }
      send404(res);
      return;
    }

    if (!err && stats.isFile()) {
      sendFile(res, candidate, 200);
      return;
    }

    send404(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`NEXUS Soluciones Financieras escuchando en el puerto ${PORT}`);
});
