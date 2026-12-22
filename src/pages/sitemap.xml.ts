import type { APIRoute } from 'astro';

// Alle pagina's, automatisch uit src/pages (geen extra pakket nodig).
const paginas = import.meta.glob('./**/*.astro');
import { projecten } from '../data/projecten';

export const GET: APIRoute = ({ site }) => {
  const paden = Object.keys(paginas)
    .filter((p) => !p.includes('[') && !p.includes('404'))
    .map((p) => p.replace(/^\.\//, '/').replace(/index\.astro$/, '').replace(/\.astro$/, '/'));
  paden.push(...projecten.map((p) => `/projecten/${p.slug}/`));
  const urls = [...new Set(paden)].sort().map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
