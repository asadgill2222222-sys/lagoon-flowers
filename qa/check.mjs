import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { readFile, readdir } from 'node:fs/promises';
import { pages, routes, serve, mobile, executablePath, readyHero } from './server.mjs';

const widths = [360,390,430];
const read = name => readFile(new URL('../' + name, import.meta.url), 'utf8');
const published = new URL((await read('index.html')).match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;
const descriptions = new Set();
const sitemap = [...(await read('sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
if (sitemap.length !== pages.length || pages.some(file => !sitemap.includes(published + '/' + (file === 'index.html' ? '' : file)))) {
  throw Error('Sitemap URLs do not match the 12 published pages');
}
if (!(await read('robots.txt')).includes('Sitemap: ' + published + '/sitemap.xml')) throw Error('Incorrect sitemap in robots.txt');
const {server, origin} = await serve();
const issues = [];
let browser;

function inspectLayout() {
  const errors = [];
  if(!['HTML','BODY'].every(tag=>getComputedStyle(document.querySelector(tag)).overflowX==='clip')) errors.push('Missing overflow clip');
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  const footer = document.querySelector('footer');
  for (const summary of footer.querySelectorAll('summary')) {
    if (summary.getBoundingClientRect().height < 56) errors.push('Small footer summary');
  }
  for (const link of footer.querySelectorAll('a')) {
    if (link.checkVisibility() && (link.scrollWidth>link.offsetWidth+1 || link.getBoundingClientRect().right>innerWidth || link.offsetHeight>55)) errors.push('Wrapped or clipped footer link');
    if (getComputedStyle(link).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  }
  if (footer.querySelector('.big').scrollWidth > footer.querySelector('.big').clientWidth + 1) errors.push('Wordmark overflow');
  return errors;
}

async function inspectReferences({servicePage, published, file, pages}) {
  const errors = [];
  const missing = file === '404.html';
  const url = published + '/' + (file === 'index.html' ? '' : file);
  const description = document.querySelector('meta[name="description"]')?.content;
  const preview = published + '/images/whatsapp-preview.jpg';
  const canonical = document.querySelectorAll('link[rel="canonical"]');
  if (canonical.length !== 1 || canonical[0].getAttribute('href') !== url) errors.push('Incorrect canonical URL');
  if (!description?.trim() || !document.title) errors.push('Missing title or description');
  const tags = {
    'og:url':url, 'og:type':'website', 'og:site_name':'Lagoon Flowers',
    'og:description':description, 'og:title':document.title, 'og:image':preview,
    'og:image:width':'1200', 'og:image:height':'630', 'twitter:title':document.title,
    'twitter:description':description, 'twitter:card':'summary_large_image', 'twitter:image':preview,
    'theme-color':'#1F4647'
  };
  for (const [name, value] of Object.entries(tags)) {
    const nodes = document.querySelectorAll('meta[' + (name.startsWith('og:') ? 'property' : 'name') + '="' + name + '"]');
    if (nodes.length !== 1 || nodes[0].content !== value) errors.push('Incorrect ' + name);
  }
  if (!document.querySelector('meta[property="og:image:alt"]')?.content.trim()) errors.push('Missing preview alt');
  if (!!document.querySelector('meta[name="robots"][content*="noindex"]') !== missing) errors.push('Incorrect indexing policy');
  if (missing && !document.querySelector('.return-links a[href="/"]')) errors.push('Missing link home');
  const head = document.querySelector('header');
  if (head.innerText.includes('<a ') || head.querySelector('.word').getBoundingClientRect().bottom > 53 ||
      head.querySelector('.bloom').getBoundingClientRect().bottom > 53) errors.push('Masthead outside its top fade');
  const urls = new Set();
  const expected = new URL('https://wa.me/971552672267');
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    // Check the deployment's absolute head URLs against this local build.
    if (url.origin === published) url = new URL(url.pathname + url.search + url.hash, location.origin);
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith("Hello Lagoon Flowers, ")) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971552672267') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=Lagoon%20Flowers%20Bint%20Al%20Matar%20St%20Mohamed%20Bin%20Zayed%20City&query_place_id=ChIJebhpHQ85Xj4RJNf_TXP2hQY') errors.push('Incorrect Maps link');
    if (url.origin === location.origin) urls.add(url.href);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:image"],meta[property="og:url"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) checkReference(item, document.baseURI, el.tagName === 'A');
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  for(const el of document.querySelectorAll('.hero-copy,.hero-copy *,header,header .word,header button.toggle')){
    if (missing && el.matches('header')) continue;
    const style=getComputedStyle(el);
    if(style.backgroundColor!=='rgba(0, 0, 0, 0)' || style.backgroundImage!=='none') errors.push('Box behind '+el.tagName);
  }
  const floating = document.querySelector('a.float[hidden][inert]');
  if (!floating || floating.href !== document.querySelector('.closing .primary').href ||
      floating.getAttribute('aria-label') !== 'Chat with Lagoon Flowers on WhatsApp') errors.push('Incorrect floating WhatsApp link');
  const messages = {
    "404": "I'd like to order flowers.",
    "index": "I'd like to order flowers.",
    "flowers": "I'd like to ask about The flowers.",
    "services/bouquets": "I'd like to ask about Bouquets.",
    "services/arrangements": "I'd like to ask about Arrangements.",
    "services/flowers-and-gifts": "I'd like to ask about Flowers & gifts.",
    "services/occasion-flowers": "I'd like to ask about Occasion flowers.",
    "how-to-order": "I have a question about How to order.",
    "flower-care-guide": "I have a question about the Flower-care guide.",
    "style-inspiration": "I'd like to ask about a picture in Style inspiration.",
    "about": "I read your About page and would like to visit the shop.",
    "faq": "I have a question about FAQ & ordering.",
    "contact": "I'm on your Contact page and would like to confirm opening times."
};
  const route = file.replace(/\.html$/, '') || 'index';
  for (const link of document.querySelectorAll('a[href*="wa.me"]')) {
    if (new URL(link.href).searchParams.get('text') !== 'Hello Lagoon Flowers, ' + messages[route]) errors.push('Incorrect page prefill');
  }
  const arabic = [...document.querySelectorAll('span[lang="ar"][dir="rtl"]')];
  if(arabic.length!==(route==='contact' ? 2 : 1) || !document.querySelector('footer .signature span[lang=ar]') ||
      (route==='contact' && !document.querySelector('main .contact span[lang=ar]'))) errors.push('Arabic name count or placement');
  for (const el of arabic) {
    const style=getComputedStyle(el);
    if(el.textContent!=='محل لاجون للزهور' || style.direction!=='rtl' || !el.checkVisibility() ||
       !style.fontFamily.startsWith('"Noto Naskh Arabic"') || !document.fonts.check('26px "Noto Naskh Arabic"',el.textContent) ||
       ![...document.fonts].some(f=>f.family.includes('Noto Naskh Arabic') && f.status==='loaded')) errors.push('Arabic text, direction or font');
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.font='36px "Noto Naskh Arabic"'; ctx.direction='rtl';
    for (const word of el.textContent.split(' ')) {
      if(Math.abs(ctx.measureText(word).width - ctx.measureText([...word].join('\u200c')).width)<.1) errors.push('Missing Arabic shaping for '+word);
    }
  }
  const social='https://www.instagram.com/lagoonflowers/';
  const accounts=[...document.querySelectorAll('a[href*="instagram.com"]')];
  if (accounts.length !== (route==='contact'?3:2) || accounts.some(a=>a.href!==social || !a.closest('footer') && route!=='contact')) errors.push('Unexpected Instagram link');
  for (const a of document.links) {
    if (a.origin !== location.origin && !['www.google.com','wa.me'].includes(a.hostname) && a.protocol!=='tel:' && a.href!==social) errors.push('Unexpected external destination');
  }
  const preloads = [...document.querySelectorAll('link[rel=preload][as=image]')];
  const sources = [...document.querySelectorAll('.hero source, .hero img')];
  if (preloads.length !== sources.length || preloads.filter(link => matchMedia(link.media || 'all').matches).length !== (missing ? 0 : 1)) {
    errors.push('Incorrect number of hero preloads');
  }
  for (const source of sources) {
    if (!preloads.some(link => link.fetchPriority === 'high' && link.imageSrcset === source.srcset &&
        link.imageSizes === source.sizes && (!source.media || link.media === source.media))) errors.push('Mismatched hero preload');
  }
  const fonts = [...document.querySelectorAll('link[rel=preload][as=font][type="font/woff2"][crossorigin]')];
  if (fonts.length !== 3 || !['display', 'body', 'arabic'].every(face =>
    fonts.some(link => link.href === location.origin + '/fonts/' + face + '.woff2'))) errors.push('Incorrect font preloads');
  if (document.styleSheets.length !== 1 || !document.querySelector('script[defer][src$="site.js"]')) errors.push('Stylesheet or deferred script');
  if (document.querySelector('.hero :is(button,.primary,a[href*="wa.me"])')) errors.push('Unexpected hero action');
  if (document.querySelectorAll('.hero h1').length!==1 || document.querySelectorAll('.hero p').length!==1) errors.push('Hero structure');
  if (!document.querySelector('button.toggle[aria-controls="menu"][aria-expanded="false"][aria-label="Open menu"]') || !document.querySelector('dialog#menu')) errors.push('Menu contract');
  if (route==='how-to-order' && document.querySelectorAll('.step').length!==8) errors.push('Order sequence');
  if (route==='faq' && document.querySelectorAll('main details').length!==9) errors.push('Missing questions');
  if (!missing && Math.abs(document.querySelector('.hero').offsetHeight - (route==='index'?innerHeight:Math.max(520,innerHeight*.77)))>1) errors.push('Unexpected hero height');
  if(document.querySelector('.float').tagName!=='A' || document.querySelectorAll('.float').length!==1) errors.push('Floating anchor contract');
  const ratings = [...document.body.innerText.matchAll(/\d\.\d on Google/g)];
  if (ratings.length !== 1 || !document.querySelector('.closing').innerText.includes('4.7 on Google')) errors.push('Misplaced rating');
  const tel = document.querySelector('.closing a[href="tel:+971552672267"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');

  for(const el of document.querySelectorAll('footer summary')) if(el.getBoundingClientRect().height<44) errors.push('Small footer summary');
  for(const el of document.querySelectorAll('footer a')) if(getComputedStyle(el).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  if(!document.querySelector('footer .big[aria-hidden="true"]')) errors.push('Missing decorative wordmark');
  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);
  const order = pages.map(file => '/' + file);
  if(menuRoutes.join()!==order.join()) errors.push('Menu routes');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.sizes || !image.alt.trim() || !(image.getAttribute('width') > 0) || !(image.getAttribute('height') > 0) ||
        !image.src.endsWith('.webp') || image.srcset.split(',').some(part => !/\.webp\s+\d+w$/.test(part.trim()))) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if(el.closest('.step').querySelector('.caption').getBoundingClientRect().top < r.bottom-1) errors.push('Portrait must precede step copy');
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
  }
  if (servicePage) {
    for (const selector of ['.foreword','.included','.making','.finishing','.audience','.questions','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (document.querySelectorAll('.step').length !== 3 || document.querySelectorAll('main details').length !== 5) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello Lagoon Flowers, I'd like to ask about " + name + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  // Decode even initially hidden gallery panels and offscreen pictures.
  await Promise.all([...document.images].map(async image => {
    const copy = new Image();
    copy.src = image.currentSrc || image.src;
    try {
      await copy.decode();
      if (!copy.naturalWidth || !copy.naturalHeight) throw Error('Empty image');
    } catch {
      errors.push('Cannot decode ' + copy.src);
    }
  }));
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

try {
  // The local server allowlists the public pages and their assets.
  browser = await chromium.launch({executablePath,args:['--no-sandbox']});
  const assets = await browser.newPage();
  await assets.goto(origin + '/');
  const images = await readdir(new URL('../images/', import.meta.url));
  // Validate every candidate, including widths that a particular device skips.
  const invalid = await assets.evaluate(async files => {
    const broken = [];
    for (const file of files) {
      const image = new Image();
      image.src = '/images/' + file;
      try {
        await image.decode();
        if (file === 'whatsapp-preview.jpg') {
          if (image.naturalWidth !== 1200 || image.naturalHeight !== 630) broken.push(file);
        } else if (image.naturalWidth !== Number(file.match(/-(\d+)\.webp$/)?.[1])) {
          broken.push(file);
        }
      } catch {
        broken.push(file);
      }
    }
    return broken;
  }, images);
  issues.push(...invalid.map(file => 'Broken or incorrectly sized image ' + file));
  await assets.close();
  for (const file of ['', ...routes]) {
    const route = '/' + file;
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage(mobile(width));
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('console', message => { if (message.type() === 'error') report(message.text()); });
      page.on('requestfailed', request => report('Failed request ' + request.url()));
      page.on('response', response => { if (response.status() >= 400) report(response.status() + ' ' + response.url()); });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      (await page.evaluate(inspectLayout)).forEach(report);
      if (file !== '404.html') await readyHero(page, file || 'index.html');
      (await page.evaluate(inspectReferences, {servicePage, published, file, pages})).forEach(report);
      if (width === 390 && file) {
        const desc = await page.locator('meta[name="description"]').getAttribute('content');
        if (descriptions.has(desc)) report('Duplicate description');
        descriptions.add(desc);
      }
      (await page.evaluate(inspectContrast)).forEach(report);
      for(const disclosure of await page.locator('details').all()) {
        await disclosure.evaluate(el=>el.open=true);
        (await page.evaluate(inspectLayout)).forEach(report);
        (await page.evaluate(inspectContrast)).forEach(report);
        await disclosure.evaluate(el=>el.open=false);
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      await page.evaluate(() => scrollTo(0, document.querySelector('.hero').offsetHeight - 18));
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Link active before hero fully out');
      await page.evaluate(() => scrollTo(0, document.querySelector('.hero').offsetHeight + 10));
      await floating.waitFor({state:'visible'});
      if (await floating.evaluate(el => el.inert || el.tagName!=='A' || el.offsetWidth < 44 || el.offsetHeight < 44 || !document.querySelector('header.past-hero') || el.href!==document.querySelector('.closing .primary').href || el.getBoundingClientRect().bottom>innerHeight-12 || el.getBoundingClientRect().right>innerWidth-12)) report('Invalid floating link or header after hero');
      if (width===390) {
        await page.emulateMedia({reducedMotion:'reduce'});
        if(file==='' || file==='index.html') {
          const choices = await page.locator('.options button').all();
          if(choices.length!==4) report('Missing flower choices');
          for(const button of choices) {
            await button.click();
            if(!await button.evaluate(b=>{
              const panel=document.getElementById(b.getAttribute('aria-controls'));
              return b.getAttribute('aria-pressed')==='true' && panel?.offsetHeight>0 &&
                 panel.querySelector('picture').dataset.image===panel.id && document.querySelectorAll('.leaf:not([hidden])').length===1;
            })) report('Wrong flower preview');
            (await page.evaluate(inspectLayout)).forEach(report);
            (await page.evaluate(inspectContrast)).forEach(report);
          }
          await page.keyboard.press('ArrowDown');
          if(!await choices[0].evaluate(b=>b===document.activeElement && b.ariaPressed==='true')) report('Keyboard flower preview');
        }
        if (file==='style-inspiration.html') {
          const zoom=page.getByRole('button',{name:'Enlarge image 1'});
          await zoom.click();
          (await page.evaluate(inspectLayout)).forEach(report);
          (await page.evaluate(inspectContrast)).forEach(report);
          await page.keyboard.press('ArrowRight');
          if (await page.locator('#album picture').getAttribute('data-image')!=='gallery-3') report('Album arrow');
          await page.getByRole('button',{name:'Previous image'}).click();
          if (await page.locator('#album picture').getAttribute('data-image')!=='gallery-2') report('Album button');
          await page.keyboard.press('Escape');
          await page.waitForFunction(()=>document.querySelectorAll('.gallery picture').length===5 && document.activeElement===document.querySelector('.zoom'));
        }
      }
      if (servicePage && width===390) {

        await page.getByRole('button',{name:'Next detail'}).click();
        await page.waitForFunction(()=>document.querySelector('.reel').scrollLeft>100);
        await page.getByRole('button',{name:'Previous detail'}).click();
        await page.waitForFunction(()=>document.querySelector('.reel').scrollLeft<2);
      }
      await page.evaluate(()=>scrollTo(0,0));
      await floating.waitFor({state:'hidden'});
      if (!await floating.evaluate(el=>el.inert)) report('Floating link not inert on return');
      await page.locator('.closing .primary').evaluate(el => el.scrollIntoView({block:document.body.classList.contains('missing')?'start':'center',behavior:'instant'}));
      await floating.waitFor({state:'visible'});
      await inspectDetails(page, report, servicePage);
      await page.evaluate(()=>scrollTo(0,0));
      await floating.waitFor({state:'hidden'});
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.close();
    }
    for(const width of [768,1280]) {
      const page = await browser.newPage({viewport:{width,height:900}});
      await page.goto(origin + route);
      await page.evaluate(()=>document.fonts.ready);
      (await page.evaluate(inspectContrast)).forEach(e=>issues.push(route+' '+width+': '+e));
      const errors = await page.evaluate(()=>{
        const failures=[];
        if (document.documentElement.scrollWidth>innerWidth) failures.push('Overflow');
        const visible = document.querySelector('footer .columns');
        if (document.querySelector('footer .big').scrollWidth>document.querySelector('footer .big').clientWidth+1) failures.push('Desktop wordmark width');
        if (visible.children.length!==3 || !visible.offsetHeight || document.querySelector('footer .compact').offsetHeight) failures.push('Desktop footer');
        for(const a of visible.querySelectorAll('a')) if(a.offsetHeight<44 || a.offsetWidth<44 || a.getBoundingClientRect().right>innerWidth+1 || getComputedStyle(a).textDecorationLine!=='none' || a.scrollWidth>a.offsetWidth+1) failures.push('Footer links');
        for(const [i,step] of [...document.querySelectorAll('.step')].entries()) {
          const img = step.querySelector('picture').getBoundingClientRect();
          const label = step.querySelector('.caption').getBoundingClientRect();
          if (Math.abs(img.width/img.height-.8)>.015 || (img.left<label.left)!==(i%2===0)) failures.push('Step layout');
        }
        return failures;
      });
      issues.push(...errors.map(e=>route+' '+width+': '+e));
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    console.log(route, widths.join('/'));
  }
  const nested = await browser.newPage(mobile(390));
  nested.on('pageerror', error => issues.push('Nested 404: ' + error.message));
  nested.on('response', res => {
    if (res.status() >= 400 && res.request().resourceType() !== 'document') issues.push('Nested 404 resource: ' + res.url());
  });
  const response = await nested.goto(origin + '/missing/path/page.html');
  if (response.status() !== 404) issues.push('Missing page returned ' + response.status());
  await nested.evaluate(() => document.fonts.ready);
  (await nested.evaluate(inspectReferences, {servicePage:false, published, file:'404.html', pages})).forEach(error => issues.push('Nested 404: ' + error));
  await nested.locator('.return-links a[href="/"]').click();
  if (nested.url() !== origin + '/') issues.push('Home link from nested 404 failed');
  await nested.close();
} finally {
  await browser?.close();
  server.close();
}
console.log(issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + pages.length + ' pages and 404, including /, /index.html and nested fallback. URLs, images, metadata, layout, controls, Arabic shaping, contrast and console passed.');
process.exitCode = issues.length ? 1 : 0;
