/* JoyTop serveri: statik fayllar + jonli AI (Gemini) oqimi. Tashqi kutubxona kerak emas: node server.js */
const http = require('http'), fs = require('fs'), path = require('path');
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) { const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ''); }
const { handler, health, json, KEY, MODEL } = require('./lib/ai'); // .env o'qilgandan keyin
const PORT = +process.env.PORT || 4829, HOST = process.env.HOST || '127.0.0.1', PUB = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/api/health') return health(req, res);
  if (url.pathname === '/api/ai') return handler(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'method' });
  let p; try { p = decodeURIComponent(url.pathname); } catch { return json(res, 400, { error: 'path' }); }
  const f = path.join(PUB, p === '/' ? 'index.html' : p);
  if (!f.startsWith(PUB + path.sep)) return json(res, 403, { error: 'path' });
  fs.readFile(f, (e, d) => { if (e) return json(res, 404, { error: 'not_found' }); res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }); res.end(req.method === 'HEAD' ? undefined : d); });
}).listen(PORT, HOST, () => console.log(`JoyTop: http://localhost:${PORT}  | AI: ${KEY ? MODEL : "ulanmagan (.env ga GEMINI_API_KEY yozing)"}`));
