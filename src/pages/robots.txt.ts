import type { APIRoute } from 'astro';
import { live } from '../data/live';

// Live: alles mag, met sitemap. Preview: niets indexeren.
export const GET: APIRoute = ({ site }) =>
  new Response(
    live
      ? `# Zoekmachines en AI-zoekdiensten (zoals OAI-SearchBot) zijn welkom.\nUser-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', site)}\n`
      : 'User-agent: *\nDisallow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
