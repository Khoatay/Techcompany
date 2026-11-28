import { catalog, publishedProducts } from '../data/catalog';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const [products, demos] = await Promise.all([publishedProducts(), catalog('demos')]);
  const paths = [
    '/', '/san-pham/', '/lab/', '/nuoi-vit/', '/gui-van-de/', '/lien-he/',
    ...products.map(({ id }) => `/san-pham/${id}/`),
    ...demos.map(({ id }) => `/lab/demo/${id}/`),
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
