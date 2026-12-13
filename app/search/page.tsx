import SearchResultsClient from '@/components/SearchResultsClient';
import { catalogue, searchProducts } from '@/lib/catalogue-recovery';

interface Product {
  id: number;
  name: string;
  slug: string;
  image_1024?: string;
  default_code?: string;
  list_price: number | null;
  [key: string]: unknown;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim();
}

async function getProducts(q: string): Promise<Product[]> { return searchProducts(q); }
async function getCatalog(): Promise<Product[]> { return catalogue; }

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const query = q.toString().trim();
  if (!query) {
    return (
      <main className="lr-container py-16 text-center">
        <span className="lr-mono text-xs text-[var(--lr-orange-600)]">// EMPTY_QUERY</span>
        <p className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-[var(--lr-navy-900)]">Saisissez un terme dans la barre de recherche.</p>
      </main>
    );
  }

  const products = await getProducts(query);
  const normalizedQuery = normalize(query);
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  let enrichedProducts = products;

  if (normalizedQuery && products.length <= 1) {
    const catalog = await getCatalog();
    const localMatches = catalog.filter((product) => {
      const normalizedName = normalize(product.name);
      const normalizedReference = normalize((product.default_code as string | undefined) || '');
      return normalizedName.includes(normalizedQuery) || normalizedReference.includes(normalizedQuery);
    });

    if (localMatches.length > products.length) {
      enrichedProducts = localMatches;
    }
  }

  const broadenedQuery = tokens.find((token) => token.length >= 3) || normalizedQuery.slice(0, Math.min(normalizedQuery.length, 4));
  const suggestions = enrichedProducts.length === 0 && broadenedQuery ? await getProducts(broadenedQuery) : [];

  return <SearchResultsClient products={enrichedProducts} query={query} suggestions={suggestions} />;
}
