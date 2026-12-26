import { notFound } from 'next/navigation';
import { base, Detail, meta } from '../../common';
import { modules as items } from '../../modules';

type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams() { return items.map(({slug}) => ({slug})); }
async function lookup({params}:Props) {
  const {slug} = await params;
  return items.find(s => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const data = await lookup(props);
  return meta(base + '/fonctionnalites/' + data.slug, data.title, data.description);
}
export default async function Page(props:Props) {
  return <Detail data={await lookup(props)} feature />;
}
