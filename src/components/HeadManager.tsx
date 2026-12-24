import { useEffect } from 'react';
import { buildStructuredData, ROUTES, RouteKey } from '../data/routes';
import { SITE } from '../data/site';

interface HeadManagerProps {
  routeKey: RouteKey | 'not-found';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function HeadManager({ routeKey }: HeadManagerProps) {
  useEffect(() => {
    if (routeKey === 'not-found') {
      document.title = 'Sayfa Bulunamadı – Origo Danışmanlık';
      upsertMeta('name', 'robots', 'noindex, nofollow');
      return;
    }

    const meta = ROUTES[routeKey];
    const canonical = `${SITE.url}${meta.path}`;
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);

    const ldData = buildStructuredData(routeKey);
    let scriptEl = document.getElementById('origo-ld-json') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'origo-ld-json';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(ldData);
  }, [routeKey]);

  return null;
}
