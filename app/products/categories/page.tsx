import type { Metadata } from 'next';
import ProductsByCategoryClient from './ProductsByCategoryClient';

export const metadata: Metadata = {
  title: 'Catégories de produits | Vidéosurveillance & sécurité Label Retail',
  description:
    "Caméras, enregistreurs, alarmes et accessoires rangés par catégorie. Pour trouver vite ce qu'il vous faut, en Côte d'Ivoire.",
  keywords: [
    'catégories vidéosurveillance',
    'caméras de sécurité Côte d\'Ivoire',
    'NVR et DVR',
    'alarmes intrusion Abidjan',
    'Label Retail produits',
  ],
  alternates: { canonical: 'https://www.labelretail.ci/products/categories' },
  openGraph: {
    title: 'Catalogue par catégorie | Label Retail',
    description:
      "Caméras, enregistreurs, alarmes et réseau : nos solutions rangées par catégorie.",
    url: 'https://www.labelretail.ci/products/categories',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Label Retail - Produits par catégorie',
    description: "Vidéosurveillance et contrôle d'accès, classés par univers métier.",
  },
  robots: { index: true, follow: true },
};

export default function ProductsByCategoryPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: 'Produits par catégorie',
    description:
      "Notre sélection de caméras, enregistreurs, alarmes, équipement réseau et accessoires, rangée par catégorie.",
    url: 'https://www.labelretail.ci/products/categories',
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: 'Accueil',
          item: 'https://www.labelretail.ci/',
        },
        {
          "@type": "ListItem",
          position: 2,
          name: 'Produits',
          item: 'https://www.labelretail.ci/products',
        },
        {
          "@type": "ListItem",
          position: 3,
          name: 'Catégories',
          item: 'https://www.labelretail.ci/products/categories',
        },
      ],
    },
  };

  return (
    <>
      <ProductsByCategoryClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
