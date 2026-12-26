import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DIST_DIR = path.resolve(__dirname, 'dist');
const INDEX_FILE = path.join(DIST_DIR, 'index.html');

app.disable('x-powered-by');

// Lightweight health check endpoint for Render
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

if (!fs.existsSync(INDEX_FILE)) {
  console.error(
    `Missing production build at ${INDEX_FILE}. Run "yarn build" or "npm run build" first.`
  );
  process.exit(1);
}

// Serve built Vite static assets (supports HTTP Range requests for hero MP4 video)
app.use(
  express.static(DIST_DIR, {
    maxAge: '1h',
    etag: true,
    acceptRanges: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  })
);

// SPA fallback for GET/HEAD requests that don't match a static file
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  if (path.extname(req.path)) {
    return res.status(404).end();
  }
  return res.sendFile(INDEX_FILE);
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
