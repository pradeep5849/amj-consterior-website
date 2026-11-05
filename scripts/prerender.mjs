import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const escapeHtml = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function documentHtml(template, page, body, origin, data) {
  const title=page.title+' | AMJ Consterior';
  const head=`<meta name="description" content="${escapeHtml(page.description)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${escapeHtml(origin+page.slug)}"><meta property="og:type" content="website"><meta property="og:site_name" content="AMJ Consterior"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(page.description)}"><meta property="og:url" content="${escapeHtml(origin+page.slug)}"><meta name="twitter:card" content="summary"><script type="application/ld+json" data-site-schema>${JSON.stringify(data).replace(/</g,'\\u003c')}</script>`;
  if(!template.includes('<div id="root"></div>')) throw new Error('Vite template mount element changed');
  return template.replace(/<meta\s+name=["']description["'][^>]*>/gi,'').replace(/<title>[^<]*<\/title>/,`<title>${escapeHtml(title)}</title>`).replace('</head>',head+'</head>').replace('<div id="root"></div>',()=>`<div id="root">${body}</div>`);
}
export async function buildSite(out=path.resolve('dist')) {
  const {pages,render,siteOrigin,structuredData}=await import('../.prerender/entry-server.js');
  if(new Set(pages.map(p=>p.slug)).size!==pages.length) throw new Error('Duplicate public routes');
  const template=await fs.readFile(path.join(out,'index.html'),'utf8');
  for(const page of pages) {
    if(!/^\/(?:[a-z0-9-]+)?$/.test(page.slug)) throw new Error('Unsafe public route');
    const body=render(page.slug);
    if(!body.includes('<h1')) throw new Error('No heading for '+page.slug);
    const file=page.slug==='/'?'index.html':`_prerender${page.slug}.html`;
    await fs.mkdir(path.dirname(path.join(out,file)),{recursive:true});
    await fs.writeFile(path.join(out,file),documentHtml(template,page,body,siteOrigin,structuredData(page)));
  }
  await fs.writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p=>`<url><loc>${escapeHtml(siteOrigin+p.slug)}</loc></url>`).join('\n')}\n</urlset>\n`);
  await fs.writeFile(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /_prerender/\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
  await fs.writeFile(path.join(out,'llms.txt'),`# AMJ Consterior\n\n> Interior design, construction and renovation services in Hassan and Alur, Karnataka, India.\n\n## Official pages\n${pages.filter(p=>['/','/about-us','/contact-us','/get-quote','/knowledge-center','/privacy-policy'].includes(p.slug)).map(p=>`- [${p.title}](${siteOrigin+p.slug})`).join('\n')}\n\nTelephone: +91 9611278818\nEmail: amjconsterior@gmail.com\n\nUse official service pages for current offerings. Calculator prices are estimates, not binding quotations.\n`);
  const rules=pages.filter(p=>p.slug!=='/').map(p=>`RewriteRule ^${p.slug.slice(1)}/?$ _prerender${p.slug}.html [L]`).join('\n');
  const htaccess=await fs.readFile(path.join(out,'.htaccess'),'utf8');
  if(!htaccess.includes('# PUBLIC_ROUTES'))throw new Error('Missing route configuration marker');
  await fs.writeFile(path.join(out,'.htaccess'),htaccess.replace('# PUBLIC_ROUTES',rules));
  await fs.writeFile(path.join(out,'404.html'),'<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page not found | AMJ Consterior</title></head><body><main><h1>Page not found</h1><p>The requested page does not exist. <a href="/">Return home</a> or <a href="/contact-us">contact us</a>.</p></main></body></html>');
  console.log(`Prerendered ${pages.length} public pages and generated crawler files.`);
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) await buildSite();
