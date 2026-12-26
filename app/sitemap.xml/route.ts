import { apiUrl } from '@/lib/api';
import { formations } from '@/lib/formations-data';
import sectors from '@/app/galon-time/secteurs.json';
import { modules } from '@/app/galon-time/modules';

export const dynamic = 'force-dynamic';
const origin = 'https://www.labelretail.ci';
const paths = [
  '/', '/products', '/products/categories', '/about', '/contact', '/formations', '/blogs',
  ...formations.map(s => '/formations/' + s.slug),
  '/galon-time',
  ...sectors.map(s => '/galon-time/' + s.slug),
  ...modules.map(s => '/galon-time/fonctionnalites/' + s.slug),
];
function xml(value:string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
type Product = {slug:string;is_online:boolean;updated_at?:string;created_at?:string;image_1024?:string};
export async function GET() {
  const rows = paths.map(path => '<url><loc>' + origin + path + '</loc></url>');
  const seen = new Set<string>();
  let complete = false;
  try {
    const result = await fetch(apiUrl('/products/get-products/'), {cache:'no-store', signal:AbortSignal.timeout(12500)});
    if (!result.ok) throw Error('Catalogue inaccessible');
    const products:Product[] = await result.json();
    if (!Array.isArray(products)) throw Error('Format inattendu');
    for (const p of products) {
      if (!p?.is_online || !p.slug || seen.has(p.slug) || /[/?#]/.test(p.slug)) continue;
      seen.add(p.slug);
      const date = Date.parse(p.updated_at || p.created_at || '');
      const modified = Number.isFinite(date) ? '<lastmod>' + new Date(date).toISOString() + '</lastmod>' : '';
      const image = p.image_1024 ? xml(apiUrl(p.image_1024)) : '';
      rows.push('<url><loc>' + origin + '/products/' + encodeURIComponent(p.slug) + '</loc>' + modified +
        (image ? '<image:image><image:loc>' + image + '</image:loc></image:image>' : '') + '</url>');
    }
    complete = seen.size > 0;
  } catch {
    console.warn('Sitemap partiel, catalogue momentanément indisponible');
  }
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    rows.join('\n') + '\n</urlset>';
  return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8',
    'Cache-Control':complete?'public, s-maxage=900, stale-while-revalidate=3600':'no-store'}});
}
