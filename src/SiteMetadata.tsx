import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteOrigin, structuredData, type PublicPage } from './seo';

export function SiteMetadata({pages}: {pages: PublicPage[]}) {
  const {pathname} = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/';
    const page = pages.find(page => page.slug === path);
    document.title = page ? `${page.title} | AMJ Consterior` : 'Page not found | AMJ Consterior';
    function meta(attribute: 'name' | 'property', key: string, content: string) {
      let node = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!node) { node = document.createElement('meta'); node.setAttribute(attribute,key); document.head.append(node); }
      node.content = content;
    }
    meta('name','robots',page ? 'index, follow' : 'noindex, follow');
    meta('name','description',page?.description ?? 'The requested page does not exist.');
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    let schema = document.head.querySelector<HTMLScriptElement>('script[data-site-schema]');
    if (!page) {
      canonical?.remove(); schema?.remove();
      for (const node of document.head.querySelectorAll('meta[property^="og:"]')) node.remove();
      return;
    }
    if (!canonical) { canonical = document.createElement('link'); canonical.rel='canonical'; document.head.append(canonical); }
    canonical.href=siteOrigin+page.slug;
    meta('property','og:type','website'); meta('property','og:site_name','AMJ Consterior');
    meta('property','og:title',document.title); meta('property','og:description',page.description); meta('property','og:url',canonical.href);
    meta('name','twitter:card','summary');
    if (!schema) { schema=document.createElement('script');schema.type='application/ld+json';schema.dataset.siteSchema='';document.head.append(schema); }
    schema.textContent=JSON.stringify(structuredData(page));
  },[pathname,pages]);
  return null;
}
