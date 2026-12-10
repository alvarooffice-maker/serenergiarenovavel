// Mapa do site para o Google: home, soluções, guias/cidades e privacidade (portal.html fica de fora, é só redirecionamento).
import type { APIRoute } from 'astro';
import { PRODUTOS } from '../data/produtos';
import { GUIAS } from '../data/guias';

export const GET: APIRoute = ({ site }) => {
  const caminhos = ['/', ...PRODUTOS.map((p) => `/solucoes/${p.slug}/`), ...GUIAS.map((g) => `/energia-solar/${g.slug}/`), '/privacidade/'];
  const urls = caminhos.map((c) => `  <url><loc>${new URL(c, site)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
