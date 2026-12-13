import http from 'node:http';
import { randomInt } from 'node:crypto';
import { once } from 'node:events';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const executablePath = '/usr/bin/google-chrome';
export const mobile = width => ({viewport:{width,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:2});
export const artifactName = route => route.replace(/\.html$/, '').replaceAll('/', '-') || 'root';
export const reports = path.join(root, 'qa', 'reports');
await mkdir(reports, {recursive:true});

const covers = {
  'index.html': 'hero-mobile',
  'flowers.html': 'flower-buckets',
  'services/bouquets.html': 'svc-bouquets',
  'services/arrangements.html': 'svc-arrangements',
  'services/flowers-and-gifts.html': 'svc-gifts',
  'services/occasion-flowers.html': 'svc-occasions',
  'how-to-order.html': 'ribbon-tray',
  'flower-care-guide.html': 'guide-care',
  'style-inspiration.html': 'gallery-1',
  'about.html': 'about-shop',
  'faq.html': 'studio-bench',
  'contact.html': 'closing'
};
export const pages = Object.keys(covers);
export const routes = [...pages, '404.html'];
const files = [];
for (const directory of ['', 'services']) {
  for (const file of await readdir(path.join(root, directory))) {
    if (file.endsWith('.html')) files.push(path.posix.join(directory, file));
  }
}
if (files.length !== routes.length || files.some(file => !routes.includes(file))) {
  throw Error('QA routes differ from site HTML files');
}

export async function readyHero(page, route) {
  const expected = route === 'index.html' && page.viewportSize().width >= 768 ? 'hero-wide' : covers[route];
  await page.evaluate(async expected => {
    const image = document.querySelector('.hero img');
    await Promise.all([document.fonts.ready, image.decode()]);
    const current = new URL(image.currentSrc);
    const alt = expected === 'hero-wide' ? image.dataset.wideAlt : image.closest('picture').dataset.alt;
    if (!image.naturalWidth || image.alt !== alt || current.origin !== location.origin ||
        current.pathname.replace(/-\d+\.webp$/, '') !== '/images/' + expected) {
      throw Error('Unexpected hero or alternative text on ' + location.pathname);
    }
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, expected);
}

const mime = {html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript', webp:'image/webp',
  woff2:'font/woff2', svg:'image/svg+xml', jpg:'image/jpeg', txt:'text/plain', xml:'application/xml'};
const config = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
const headers = config.headers.map(({source, headers}) => ({
  pattern: new RegExp('^' + source + '$'),
  values: Object.fromEntries(headers.map(({key,value}) => [key,value]))
}));

export async function serve() {
  const missing = await readFile(path.join(root, '404.html'));
  const compressed = new Map();
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = pathname === '/' ? 'index.html' : pathname.slice(1);
      if (!routes.includes(file) && !/^(?:site\.(?:css|js)|favicon\.svg|robots\.txt|sitemap\.xml|fonts\/[\w-]+\.woff2|images\/[\w-]+\.(?:webp|jpg))$/.test(file)) {
        throw Error('Outside published site');
      }
      let data = await readFile(path.join(root, file));
      // Serve text with HTTP compression when the browser supports it.
      if (/\.(html|css|js|svg|xml|txt)$/.test(file)) {
        res.setHeader('Vary','Accept-Encoding');
        if (/\bbr\b/.test(req.headers['accept-encoding'] || '')) {
          const cached = compressed.get(file);
          if (!cached?.original.equals(data)) {
            compressed.set(file, {original:data, body:brotliCompressSync(data, {
              params:{[constants.BROTLI_PARAM_QUALITY]:5}
            })});
          }
          data = compressed.get(file).body;
          res.setHeader('Content-Encoding','br');
        }
      }
      for (const {pattern, values} of headers) {
        if (pattern.test(pathname)) {
          for (const [key, value] of Object.entries(values)) res.setHeader(key, value);
        }
      }
      res.writeHead(200, {'content-type':mime[path.extname(file).slice(1)], 'content-length':data.length});
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(404, {'content-type':mime.html, 'content-length':missing.length});
      res.end(req.method === 'HEAD' ? undefined : missing);
    }
  });
  for (;;) {
    server.listen(randomInt(41000, 49000), '127.0.0.1');
    try {
      await once(server, 'listening');
      break;
    } catch (error) {
      if (error.code !== 'EADDRINUSE') throw error;
    }
  }
  return {server, origin:'http://127.0.0.1:' + server.address().port};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {origin} = await serve();
  console.log(origin);
}
