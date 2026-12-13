import path from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dependency } from './dependencies.mjs';
import { root, pages, serve, executablePath, artifactName } from './server.mjs';

const { default: lighthouse } = await dependency('lighthouse');
const { launch } = await dependency('chrome-launcher');
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const metrics = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time'];
const live = process.argv.includes('--live');
const routes = process.argv.slice(2).filter(arg => arg !== '--live').map(route => route === '/' ? 'index.html' : route.replace(/^\//, ''));
if (routes.some(route => !pages.includes(route))) throw Error('Unknown Lighthouse route');

async function audit(origin, page) {
  const chrome = await launch({
    chromePath: executablePath,
    chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage']
  });
  try {
    const { lhr } = await lighthouse(origin + '/' + (page === 'index.html' ? '' : page), {
      port: chrome.port, logLevel: 'error', formFactor: 'mobile', onlyCategories: categories
    });
    if (lhr.runtimeError) throw Error(lhr.runtimeError.message);
    const findings = Object.fromEntries(categories.map(key => [
      key, lhr.categories[key].auditRefs.filter(ref => ref.weight > 0).map(ref => lhr.audits[ref.id])
        .filter(audit => typeof audit.score === 'number' && audit.score < 0.9)
        .map(audit => ({id:audit.id, title:audit.title, score:audit.score, details:audit.details?.items}))
    ]));
    return {
      page,
      categories: Object.fromEntries(categories.map(key => [key, Math.round(lhr.categories[key].score * 100)])),
      metrics: Object.fromEntries(metrics.map(key => [key, lhr.audits[key].numericValue])),
      findings,
      diagnostics: Object.fromEntries(Object.values(lhr.audits)
        .filter(a => a.score !== null && a.score < 0.9)
        .map(a => [a.id, {score: a.score, title: a.title, displayValue: a.displayValue,
          details: a.id === 'image-delivery-insight' ? a.details?.items : undefined}]))
    };
  } finally {
    await chrome.kill();
  }
}

const out = path.join(root, 'lighthouse', live ? 'live' : '');
await mkdir(out, { recursive: true });
const table = ['# Mobile Lighthouse', '', '| Page | Performance | Accessibility | Best practices | SEO | CLS |', '|---|---:|---:|---:|---:|---:|'];
const { origin, server } = live
  ? {origin: new URL((await readFile(path.join(root, 'index.html'), 'utf8')).match(/<link rel="canonical" href="([^"]+)"/)[1]).origin}
  : await serve();
try {
  for (const page of pages) {
    if (routes.length && !routes.includes(page)) continue;
    const file = path.join(out, artifactName(page) + '.json');
    const report = await audit(origin, page);
    await writeFile(file, JSON.stringify(report, null, 2) + '\n');
    const scores = categories.map(key => report.categories[key]);
    const cls = report.metrics['cumulative-layout-shift'];
    if (report.page !== page || !scores.every(Number.isInteger) || !Number.isFinite(cls)) {
      throw Error('Invalid report for ' + page);
    }
    if (scores[0] < 95 || scores.slice(1).some(score => score < 100) || cls !== 0 || Object.values(report.findings).some(items => items.length)) process.exitCode = 1;
    table.push('| ' + [page, ...scores, cls].join(' | ') + ' |');
    console.log(page, scores.join(' / '), 'CLS', cls);
  }
  if (!routes.length) await writeFile(live ? path.join(out, 'summary.md') : path.join(root, 'lighthouse-summary.md'), table.join('\n') + '\n');
} finally {
  server?.close();
}
