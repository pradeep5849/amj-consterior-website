import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { documentHtml } from './prerender.mjs';
import { pages, siteOrigin } from '../.prerender/entry-server.js';

test('every public route has readable HTML, metadata and its own canonical URL',async()=>{
  assert.equal(new Set(pages.map(p=>p.slug)).size,pages.length);
  for(const page of pages){
    const file=page.slug==='/'?'dist/index.html':`dist/_prerender${page.slug}.html`;
    const html=await fs.readFile(file,'utf8');
    assert.equal((html.match(/<h1[ >]/g)||[]).length,1,page.slug+' must have one page heading');
    assert(html.includes(`href="${siteOrigin+page.slug}"`),page.slug);
    assert.match(html,/<meta name="description" content="[^"]+">/);
    const schema=html.match(/<script type="application\/ld\+json" data-site-schema>(.*?)<\/script>/s);
    assert(schema,page.slug);const data=JSON.parse(schema[1]);
    assert(data['@graph'].some(x=>x['@type']==='LocalBusiness'));
    assert(data['@graph'].some(x=>x['@type']==='WebPage'&&x.url===siteOrigin+page.slug));
    assert(!html.includes('same lead form flow'));
  }
});
test('crawler files cover all public routes and unknown paths do not use SPA fallback',async()=>{
  const xml=await fs.readFile('dist/sitemap.xml','utf8');
  assert.equal((xml.match(/<loc>/g)||[]).length,pages.length);
  for(const p of pages)assert(xml.includes(`<loc>${siteOrigin+p.slug}</loc>`));
  assert((await fs.readFile('dist/robots.txt','utf8')).includes(siteOrigin+'/sitemap.xml'));
  const rules=await fs.readFile('dist/.htaccess','utf8');
  assert(!rules.includes('# PUBLIC_ROUTES'));
  for(const p of pages.filter(p=>p.slug!=='/'))assert(rules.includes(`_prerender${p.slug}.html`));
  assert(rules.includes('RewriteRule ^ - [R=404,L]'));
  assert((await fs.readFile('dist/404.html','utf8')).includes('noindex, follow'));
});
test('metadata escapes markup and JSON-LD cannot terminate its script',()=>{
  const html=documentHtml('<head><title>x</title></head><div id="root"></div>',{slug:'/',title:'<unsafe> & "quote"',description:'<description>'},'<h1>Content</h1>',siteOrigin,{text:'</script><script>alert(1)</script>'});
  assert(html.includes('&lt;unsafe&gt; &amp; &quot;quote&quot;'));
  assert(!html.includes('</script><script>alert'));
  assert(html.includes('\\u003c/script>'));
});

test('stock images are responsive, labeled, and do not request missing local photos',async()=>{
  const home=await fs.readFile('dist/index.html','utf8');
  assert(home.includes('Design inspiration'));
  assert(!/<img[^>]+src="\/photos\//.test(home));
  assert.match(home,/<img[^>]+srcSet=/i);
  assert(home.includes('fetchPriority="high"'));
  assert(home.includes('loading="eager"'));
});
