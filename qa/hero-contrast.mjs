import path from 'node:path';
import {writeFile} from 'node:fs/promises';
import {dependency} from './dependencies.mjs';
const {chromium} = (await dependency('playwright-core')).default;
import {serve, pages, executablePath, readyHero, root} from './server.mjs';

const {server, origin} = await serve();
const results = [];
let browser;
try {
  browser = await chromium.launch({executablePath, args:['--no-sandbox']});
  for (const route of pages) {
    for (const [width,dpr] of [[360,1],[390,1],[430,1],[360,2],[375,2],[390,2],[430,2],[768,1],[1280,1],[1440,1],[1920,1]]) {
      const height = width === 768 ? 1024 : width === 1280 ? 800 : width === 1440 ? 900 : width === 1920 ? 1080 : 844;
      const page = await browser.newPage({viewport:{width,height}, deviceScaleFactor:dpr, reducedMotion:'reduce'});
      await page.goto(origin+'/'+route);
      await readyHero(page, route);
      const elements = await page.evaluate(() => [...document.querySelectorAll('.hero h1,.hero p,.hero a,header .word,header .bloom,header button.toggle')].map(el => {
        const r = el.getBoundingClientRect();
        if (r.top<0 || r.left<0 || r.right>innerWidth+0.01 || r.bottom>innerHeight+0.01) throw Error('Text outside viewport');
        const d = devicePixelRatio;
        return {label:el.matches('.word')?'Wordmark':el.matches('.bloom')?'Flower':el.tagName.toLowerCase(), rgb:getComputedStyle(el).color.match(/[\d.]+/g).map(Number),x:Math.floor(r.x*d),y:Math.floor(r.y*d),w:Math.ceil(r.right*d)-Math.floor(r.x*d),h:Math.ceil(r.bottom*d)-Math.floor(r.y*d)};
      }));
      await page.addStyleTag({content:'header > *,.hero-copy > *{visibility:hidden!important}'});
      const png = (await page.screenshot()).toString('base64');
      const samples = await page.evaluate(async ({png,elements}) => {
        const img = new Image();
        img.src='data:image/png;base64,'+png;
        await img.decode();
        const canvas=document.createElement('canvas');
        canvas.width=img.width; canvas.height=img.height;
        const ctx=canvas.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(img,0,0);
        const linear=Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4);
        const lum=(r,g,b)=>.2126*linear[r]+.7152*linear[g]+.0722*linear[b];
        return elements.map(({label,rgb,x,y,w,h})=>{
          const data=ctx.getImageData(x,y,w,h).data;
          const values=new Float64Array(w*h);
          for(let i=0;i<values.length;i++) values[i]=lum(data[4*i],data[4*i+1],data[4*i+2]);
          values.sort();
          const bg=values[Math.ceil(values.length*.95)-1];
          const fg=lum(...rgb);
          if(rgb.length!==3) throw Error('Expected opaque foreground');
          return {label,bg,ratio:(fg+.05)/(bg+.05),peak:(fg+.05)/(values.at(-1)+.05)};
        });
      },{png,elements});
      results.push(...samples.map(sample=>({route,width,height,dpr,...sample})));
      await page.close();
    }
  }
} finally {await browser?.close();server.close();}
results.sort((a,b)=>a.ratio-b.ratio);
const first=results[0];
const worstPeak=results.reduce((a,b)=>a.peak<b.peak?a:b);
for (const region of ['Navbar', 'Hero']) {
  const group = results.filter(r => ['Wordmark', 'Flower', 'button'].includes(r.label) === (region === 'Navbar'));
  console.log(region, 'minimum P95', group[0].ratio.toFixed(3), 'minimum peak', Math.min(...group.map(r=>r.peak)).toFixed(3));
}
const summary='Lowest P95 contrast '+first.ratio.toFixed(2)+':1 on '+first.route+' at '+first.width+'×'+first.height+' ('+first.label+'). Lowest peak '+worstPeak.peak.toFixed(3)+':1 on '+worstPeak.route+' at '+worstPeak.width+'×'+worstPeak.height+' ('+worstPeak.label+').';
await writeFile(path.join(root, 'hero-contrast.md'),['# Rendered hero contrast','',summary,'','Each decoded hero URL was checked against the locally built WebPs for the route and width. Opaque parchment foreground over the sampled browser screenshot. P95 uses the 95th percentile of pixel luminance across the full element rectangle. Peak uses its brightest single pixel.','','| Page | Viewport | Element | P95 luminance | P95 ratio | Peak ratio |','|---|---|---|---:|---:|---:|',...results.map(r=>'| '+[r.route,r.width+'×'+r.height+' @'+r.dpr+'x',r.label,r.bg.toFixed(5),r.ratio.toFixed(3),r.peak.toFixed(3)].join(' | ')+' |'),''].join('\n'));
console.log(summary);
if(results.some(r=>r.ratio<4.5 || r.peak<4.5)) process.exitCode=1;
