import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';

const title = 'Hikvision et pointage Galon Time en Côte d’Ivoire';
const description = 'Intégrateur à Abidjan, Label Retail installe la vidéosurveillance, le contrôle d’accès et les pointeuses Hikvision. Découvrez le logiciel de pointage Galon Time.';
const url = 'https://www.labelretail.ci/';
export const metadata: Metadata = {
  title,description,alternates:{canonical:url},
  openGraph:{title,description,url,type:'website',locale:'fr_CI',siteName:'Label Retail',images:[url+'images/temps_presence.jpg']},
  twitter:{card:'summary_large_image',title,description,images:[url+'images/temps_presence.jpg']},
  robots:{index:true,follow:true},
};

export default function Home() {
  const organizationSchema = {
    '@context':'https://schema.org','@type':'LocalBusiness','@id':url+'#label-retail',
    name:'Label Retail',url,image:url+'images/lr.png',telephone:'+2250788899965',email:'info@label-ci.com',
    address:{'@type':'PostalAddress',addressCountry:'CI',addressLocality:'Abidjan'},
    areaServed:{'@type':'Country',name:'Côte d’Ivoire'},
    openingHours:'Mo-Fr 08:30-17:00',
    makesOffer:[
      {'@type':'Offer',url:url+'products',category:'Sécurité électronique'},
      {'@type':'Offer',url:url+'galon-time',itemOffered:{'@type':'Service','@id':url+'galon-time#service',name:'Installation et accompagnement Galon Time'}}
    ],
  };
  return <>
    <HomePageClient />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}} />
  </>;
}
