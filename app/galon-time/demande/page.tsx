import Link from 'next/link';
import { base } from '../common';
import { modules } from '../modules';
import sectors from '../secteurs.json';
import Form from './Form';

export const metadata = {
  title: 'Démo et devis Galon Time',
  description: 'Préparez votre demande de démonstration ou de devis avec Label Retail à Abidjan.',
  robots: {index:false,follow:true},
  alternates: {canonical: base + '/demande'}
};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const {type,ref,sujet} = await searchParams;
  const model = typeof ref === 'string' && /^[A-Za-z0-9][A-Za-z0-9 ._()+/-]{0,63}$/.test(ref) ? ref : '';
  const subject = [...modules,...sectors].find(s => s.label === sujet)?.label || '';
  const quote = type === 'devis';
  return <div className="gt gt-request"><div className="lr-container">
    <div>
      <Link href={base} className="gt-textlink">← Galon Time</Link>
      <h1>{quote ? 'Obtenir un devis' : 'Demander une démo'}</h1>
      <p>{quote ? 'Nous préparons votre estimation en fonction de vos effectifs, de vos sites et du matériel nécessaire.' : 'Indiquez-nous comment vos équipes pointent aujourd’hui. Nous conviendrons ensemble d’un créneau pour la démonstration.'}</p>
      {subject && <p><strong>Votre projet</strong> · {subject}</p>}
      <p>Vous préférez appeler ?<br/><a className="gt-textlink" href="tel:+2250788899965">+225 07 88 89 99 65</a></p>
    </div>
    <Form key={[type,model,subject].join('-')} quote={quote} model={model} subject={subject}/>
  </div></div>;
}
