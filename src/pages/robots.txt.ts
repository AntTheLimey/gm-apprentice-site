// Every crawler is welcome, search and AI alike: the site exists to be found.
// Branch previews and the old workers.dev address send X-Robots-Tag: noindex (public/_headers).
// /raven is the analytics relay (worker/index.mjs), not a page; Google found it and /where
// (its country endpoint, read relative) in the page script and listed them as 404s.
// Built from the site address, so a domain move is still one SITE_URL change.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /raven\nDisallow: /where\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
