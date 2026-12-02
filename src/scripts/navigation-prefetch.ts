import { prefetch } from 'astro:prefetch';
import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';
import { portfolioPaths } from '../data/navigation';

interface Page {
  html: string;
  url: string;
}

const paths = new Set<string>(Object.values(portfolioPaths));
const pages = new Map<string, { expires: number; request: Promise<Page | undefined> }>();
const lifetime = 30_000;

function routePath(url: URL) {
  if (url.origin !== location.origin || url.search) return;
  const path = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  return paths.has(path) ? path : undefined;
}

export function prefetchMenu(links: Iterable<HTMLAnchorElement>) {
  if (import.meta.env.DEV) {
    for (const link of links) prefetch(link.href);
    return;
  }

  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (!navigator.onLine || connection?.saveData || connection?.effectiveType?.includes('2g')) return;

  for (const link of links) {
    if (link.getAttribute('aria-current') === 'page') continue;
    const path = routePath(new URL(link.href));
    if (!path || (pages.get(path)?.expires ?? 0) > performance.now()) continue;

    const request = (async () => {
      try {
        const response = await fetch(path, { priority: 'low' });
        const type = response.headers.get('content-type')?.split(';', 1)[0].trim();
        if (!response.ok || type !== 'text/html' || routePath(new URL(response.url)) !== path) return;
        return { html: await response.text(), url: response.url };
      } catch {}
    })();
    pages.set(path, { expires: performance.now() + lifetime, request });
    void request.then((page) => {
      if (!page && pages.get(path)?.request === request) pages.delete(path);
    });
  }
}

export function prefetchedPage(url: URL) {
  const path = routePath(url);
  const page = path && pages.get(path);
  if (page && page.expires > performance.now()) return page.request;
}

export async function usePrefetchedPage(event: TransitionBeforePreparationEvent, request: Promise<Page | undefined>) {
  const page = await request;
  if (event.signal.aborted) return true;
  if (!page) return false;

  const incoming = new DOMParser().parseFromString(page.html, 'text/html');
  if (!incoming.querySelector('meta[name="astro-view-transitions-enabled"]')) return false;

  // The router handles stylesheet preparation if a different build is served.
  const currentStyles = new Set(Array.from(document.querySelectorAll('head link[rel="stylesheet"]'), (link) => link.getAttribute('href')));
  if (Array.from(incoming.querySelectorAll('head link[rel="stylesheet"]')).some((link) => !currentStyles.has(link.getAttribute('href')))) return false;

  const target = new URL(page.url);
  target.hash = event.to.hash;
  event.to = target;
  event.newDocument = incoming;
  return true;
}
