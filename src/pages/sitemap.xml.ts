import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async () => {
  const root = 'https://larymak.netlify.app';
  const pages = ['/', '/about/', '/work/', '/writing/', '/projects/', '/speaking/', '/resume/', '/contact/'];
  const work = (await getCollection('work')).filter((item) => !item.data.draft);
  pages.push(...work.map((item) => `/work/${item.id}/`));
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((page) => `<url><loc>${root}${page}</loc></url>`).join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
