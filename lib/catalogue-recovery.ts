import data from '@/public/catalogue-recovery/catalogue.json';
export const catalogue = data;
const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
export function findProduct(slug:string){return catalogue.find(p=>p.slug===slug)??null;}
export function searchProducts(q:string){const n=normalize(q.trim());return n?catalogue.filter(p=>normalize([p.name,p.slug,p.default_code,p.brand,p.categ_id,p.category_main].join(' ')).includes(n)).slice(0,100):[];}
