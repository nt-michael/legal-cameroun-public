import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FichePageTemplate } from '@/components/fiches-pratiques';
import FaqJsonLd from '@/components/seo/FaqJsonLd';
import { getFicheBySlug } from '@/lib/fiches-pratiques-data';
import { getRequestLanguage } from '@/lib/lang';
import { createPageMetadata } from '@/lib/seo-utils';

const fiche = getFicheBySlug('immatriculation-avec-atom');

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata('/fiches-pratiques/immatriculation-avec-atom', {
    fr: {
      title: 'ATOM DGI : immatriculation et ré-immatriculation fiscale au Cameroun | Legal Cameroun',
      description:
        'Obtenez ou rattachez votre NIU sur ATOM avant le 31 décembre 2026 : étapes, pièces à fournir, redevance de 1 000 FCFA et solutions aux blocages.',
      keywords: [
        'ATOM DGI',
        'ATOM cameroun',
        'immatriculation fiscale cameroun',
        'ré-immatriculation ATOM',
        'NIU cameroun',
        'Harmony DGI',
      ],
      openGraph: {
        title: "ATOM DGI Cameroun : l'immatriculation fiscale étape par étape",
        description:
          'Obtenez ou rattachez votre NIU sur ATOM avant le 31 décembre 2026 : étapes, pièces à fournir, redevance de 1 000 FCFA et solutions aux blocages.',
        type: 'article',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'ATOM DGI : immatriculation et ré-immatriculation fiscale au Cameroun | Legal Cameroun',
        description:
          'Obtenez ou rattachez votre NIU sur ATOM avant le 31 décembre 2026 : étapes, pièces à fournir, redevance de 1 000 FCFA et solutions aux blocages.',
      },
    },
    en: {
      title: 'ATOM DGI: tax registration and re-registration in Cameroon | Legal Cameroun',
      description:
        'Get or link your NIU on ATOM before 31 December 2026: steps, documents to provide, the 1,000 FCFA fee and fixes for common issues.',
      keywords: [
        'ATOM DGI',
        'ATOM cameroon',
        'tax registration cameroon',
        'ATOM re-registration',
        'NIU cameroon',
        'Harmony DGI',
      ],
      openGraph: {
        title: 'ATOM DGI Cameroon: tax registration step by step',
        description:
          'Get or link your NIU on ATOM before 31 December 2026: steps, documents to provide, the 1,000 FCFA fee and fixes for common issues.',
        type: 'article',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'ATOM DGI: tax registration and re-registration in Cameroon | Legal Cameroun',
        description:
          'Get or link your NIU on ATOM before 31 December 2026: steps, documents to provide, the 1,000 FCFA fee and fixes for common issues.',
      },
    },
  });
}

export default async function ImmatriculationAtomPage() {
  if (!fiche) {
    notFound();
  }
  const lang = await getRequestLanguage();

  return (
    <>
      {fiche.faq && <FaqJsonLd items={fiche.faq.items} lang={lang} />}
      <FichePageTemplate fiche={fiche} />
    </>
  );
}
