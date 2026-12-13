import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { dependency } from './dependencies.mjs';
import { pages, routes, reports, serve, mobile, executablePath, artifactName, readyHero } from './server.mjs';

const { chromium } = (await dependency('playwright-core')).default;
const full = process.argv.includes('--full');
const request = process.argv.slice(2).filter(arg => arg !== '--full');
const targets = request.length ? request : pages;
if (targets.some(file => !routes.includes(file))) throw Error('Unknown screenshot route');
const out = path.join(reports, 'shots');
await mkdir(out, {recursive:true});
const { server, origin } = await serve();
let browser;
try {
  browser = await chromium.launch({executablePath, args:['--no-sandbox']});
  for (const file of targets) {
    for (const width of full ? [360,390,430,1280] : [390]) {
      const viewport = width === 1280 ? {viewport:{width, height:800}} : mobile(width);
      const page = await browser.newPage({...viewport, reducedMotion:'reduce'});
      await page.goto(origin + '/' + file);
      if (file !== '404.html') await readyHero(page, file);
      await page.evaluate(async () => {
        await document.fonts.ready;
        if (scrollY !== 0) throw Error('Page did not open at the top');
        for (const image of document.images) {
          const box = image.getBoundingClientRect();
          if (box.top < innerHeight && box.bottom > 0 && box.width) await image.decode();
        }
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      const base = path.join(out, artifactName(file) + '-' + width);
      const options = {scale:'css', animations:'disabled'};
      await page.screenshot({...options, path:base + '-fold.png'});
      if (full && (width === 390 || width === 1280)) {
        if (file === 'index.html' && width === 390) {
          await page.getByRole('button', {name:'Open menu'}).click();
          await page.getByRole('dialog').waitFor({state:'visible'});
          await page.screenshot({...options, path:path.join(out, 'menu-open-390.png')});
          await page.keyboard.press('Escape');
          await page.waitForFunction(() => document.querySelector('.toggle').ariaExpanded === 'false');
          await page.evaluate(() => document.activeElement.blur());
        }
        await page.evaluate(async () => {
          for (const image of document.images) {
            if (!image.getBoundingClientRect().width) continue;
            image.scrollIntoView({block:'center',inline:'center'});
            await new Promise(resolve => requestAnimationFrame(resolve));
            await image.decode();
          }
          for (const strip of document.querySelectorAll('.reel')) strip.scrollLeft = 0;
          scrollTo(0,0);
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        await page.screenshot({...options, path:base + '-full.png', fullPage:true});
      }
      await page.close();
    }
    console.log(file);
  }
} finally {
  await browser?.close();
  server.close();
}
