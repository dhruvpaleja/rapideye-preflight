// Cloudflare Pages Function: send the pages.dev copy of the site to the real domain.
// Drop this into the Pages project that serves rapideye-seo-tools.pages.dev.
//
// Only the production alias is redirected. Preview deploys (<hash>.rapideye-seo-tools.pages.dev)
// keep working, so the team can still check a branch before it goes live.

const CANONICAL = "https://rapideyeinspections.com";
const MIRRORS = new Set(["rapideye-seo-tools.pages.dev"]);

export function redirectFor(requestUrl) {
  const url = new URL(requestUrl);
  if (!MIRRORS.has(url.hostname)) return null;
  return CANONICAL + url.pathname + url.search;
}

export async function onRequest(context) {
  const to = redirectFor(context.request.url);
  if (to) return Response.redirect(to, 301);
  return context.next();
}
