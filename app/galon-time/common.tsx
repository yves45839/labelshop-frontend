import type { Metadata } from 'next';
import Link from 'next/link';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import sectors from './secteurs.json';
import { modules } from './modules';

export const base = '/galon-time';
export const origin = 'https://www.labelretail.ci';
export const photo = '/images/temps_presence.jpg';
export const url = origin + base;
export const mainTitle = 'Galon Time | Logiciel de pointage en Côte d’Ivoire';
export const mainDescription = 'Pointage sur mobile ou pointeuse, horaires en 3×8 et suivi multisite. Label Retail installe Galon Time et forme vos équipes à Abidjan et en Côte d’Ivoire.';
export function meta(path: string, title: string, description: string): Metadata {
  const canonical = origin + path;
  return {
    title, description, alternates: { canonical },
    openGraph: { title, description, url: canonical, type: 'website', locale: 'fr_CI', siteName: 'Label Retail',
      images: [{url: origin + photo, width: 940, height: 788, alt: 'Employée à son poste de travail'}] },
    twitter: {card: 'summary_large_image', title, description, images: [origin + photo]},
  };
}

export function Structured({path, title, description, faq}: {path:string; title:string; description:string; faq:string[][]}) {
  const page = origin + path;
  const company = origin + '/#label-retail';
  const crumbs = [['Accueil',origin + '/'],['Galon Time',url]];
  if (page !== url) crumbs.push([title,page]);
  const graph = [
    {'@type': 'LocalBusiness', '@id':company, name:'Label Retail', url:origin + '/', telephone:'+2250788899965', email:'info@label-ci.com', image:origin + '/images/lr.png',
      address:{'@type':'PostalAddress',addressLocality:'Abidjan',addressCountry:'CI'}},
    {'@type': 'Service','@id': page + '#service', url:page, name:title, description,
      provider:{'@id':company},areaServed:{'@type':'Country',name:'Côte d’Ivoire'},
      serviceType:'Intégration et assistance Galon Time', brand:{'@type':'Brand',name:'Galon Time'}},
    {'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i) => ({'@type':'ListItem',position:i+1,name,item}))},
    {'@type':'FAQPage',mainEntity:faq.map(([name,text]) => ({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}} />;
}

export function Actions({subject=''}: {subject?:string}) {
  const suffix = subject ? '&sujet=' + encodeURIComponent(subject) : '';
  const note = 'Bonjour Label Retail, je souhaite échanger avec un conseiller sur Galon Time' + (subject ? ' (' + subject + ')' : '') + '.';
  return <div className="gt-actions">
    <Link className="gt-demo" href={base + '/demande?type=demo' + suffix}>Demander une démo <FaArrowRight aria-hidden /></Link>
    <Link className="gt-quote" href={base + '/demande?type=devis' + suffix}>Obtenir un devis</Link>
    <a className="gt-wa" href={'https://wa.me/2250788899965?text=' + encodeURIComponent(note)} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden /> Parler à un expert sur WhatsApp</a>
  </div>;
}

export function Questions({faq}:{faq:string[][]}) {
  return <section className="gt-section gt-faq lr-container">
    <h2>Questions fréquentes</h2>
    <div>{faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>;
}

export function Closing({subject=''}:{subject?:string}) {
  return <section className="gt-close"><div className="lr-container">
    <div><span className="gt-kicker">Label Retail · Abidjan</span><h2>Parlons de vos horaires et de vos sites</h2>
    <p>Indiquez votre effectif et les équipements déjà en place. Notre équipe préparera un échange adapté à votre activité.</p></div>
    <Actions subject={subject} />
  </div></section>;
}

type Info = typeof sectors[number] & {related?:string};
export function Detail({data,feature=false}:{data:Info;feature?:boolean}) {
  const path = base + (feature ? '/fonctionnalites/' : '/') + data.slug;
  const links = feature ? sectors.filter(s => s.slug === data.related) : modules.filter(m => m.related === data.slug);
  return <article className="gt">
    <Structured path={path} title={data.title} description={data.description} faq={data.faq} />
    <div className="gt-hero gt-detail"><div className="lr-container">
      <div>
        <nav className="gt-crumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <Link href={base}>Galon Time</Link> / {data.label}</nav>
        <h1>{data.h1}</h1><p>{data.intro}</p>
        <Actions subject={data.label} />
      </div>
      <aside><span className="gt-kicker">Exemple de terrain</span><p>{data.example}</p></aside>
    </div></div>
    <section className="gt-section lr-container">
      <span className="gt-kicker">Accompagnement par Label Retail</span>
      <h2>Les étapes à prévoir</h2>
      <ol className="gt-steps">{data.steps.map(([heading,body],index) => <li key={heading}><span>0{index+1}</span><h3>{heading}</h3><p>{body}</p></li>)}</ol>
    </section>
    <div className="gt-cross"><div className="lr-container">
      <Link href={base}>Découvrir Galon Time</Link>
      {links.map(l => <Link key={l.slug} href={base + (feature ? '/' : '/fonctionnalites/') + l.slug}>{l.label}</Link>)}
      {['pointeuse-biometrique-abidjan','installation-maintenance','terminaux','pointage'].includes(data.slug) &&
        <Link href="/products/ds-k1t342mfwx-e1">Voir la pointeuse Hikvision DS-K1T342MFWX-E1</Link>}
      {data.slug==='agents-de-securite' && <Link href={base + '/quarts-tournants'}>Organiser les quarts de nuit</Link>}
      <Link href="/formations/systeme-pointage">Formation au pointage</Link>
    </div></div>
    <Questions faq={data.faq}/><Closing subject={data.label}/>
  </article>;
}
