// Bundles the game into one HTML file. --serve runs a dev server instead.
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http';
const root = path.resolve(import.meta.dirname, '..'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
if (process.argv.includes('--serve')) {
  const port = process.env.PORT || 5191;
  http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)), f = p.endsWith(path.sep) ? p + 'index.html' : p; if (!f.startsWith(root + path.sep) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r); }).listen(port, '127.0.0.1', () => console.log(`Uninstall Wizard: http://localhost:${port}/`));
} else {
  const A = root + '/src/assets/', uri = f => `data:${types[path.extname(f)]};base64,${fs.readFileSync(A + f).toString('base64')}`, read = f => fs.readFileSync(path.join(root, f), 'utf8');
  const js = (await build({ entryPoints: [root + '/src/main.js'], bundle: true, write: false, format: 'iife', target: 'es2022' })).outputFiles[0].text.replaceAll('</script', '<\\/script');
  const css = read('src/style.css').replace(/assets\/(\w+\.woff2)/g, (_, f) => uri(f));
  const html = read('index.html').replace('src/assets/icon.png', () => uri('icon.png')).replace('<link rel="stylesheet" href="src/style.css">', () => `<style>${css}</style>`).replace('<script type="module" src="src/main.js"></script>', () => `<script>${js}</script>`);
  fs.mkdirSync(root + '/dist', { recursive: true }); fs.writeFileSync(root + '/dist/uninstall-wizard.html', html); console.log('dist/uninstall-wizard.html', (html.length / 1e3).toFixed(0) + ' KB');
}
