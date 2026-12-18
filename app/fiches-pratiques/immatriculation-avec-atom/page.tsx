import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FichePageTemplate } from '@/components/fiches-pratiques';
import AtomArticleJsonLd from '@/components/seo/AtomArticleJsonLd';
import FaqJsonLd from '@/components/seo/FaqJsonLd';
import { atomFrenchMetadata } from '@/lib/atom-metadata';
import { getFicheBySlug } from '@/lib/fiches-pratiques-data';
import { getRequestLanguage } from '@/lib/lang';
import { createPageMetadata } from '@/lib/seo-utils';

const fiche = getFicheBySlug('immatriculation-avec-atom');

// Share tags of the SEO brief of 2026-12-18, valid all year. The French title and description
// change on 1 January 2027 by themselves (lib/atom-metadata.ts).
const shareTitle = 'ATOM DGI : s’immatriculer et obtenir son NIU, étape par étape';
const shareImage = {
  url: '/images/og/atom-dgi.jpg',
  width: 1200,
  height: 630,
  alt: 'Guide d’immatriculation sur la plateforme ATOM de la DGI – Legal Cameroun',
};

const englishTitle = 'ATOM DGI Cameroon: Tax Registration, NIU and Login (2026)';
const englishDescription =
  'Register on ATOM, Cameroon’s online tax registration platform: create your account, get your NIU (TIN), pay the 1,000 FCFA fee and fix common errors.';

export async function generateMetadata(): Promise<Metadata> {
  const french = atomFrenchMetadata();

  return createPageMetadata('/fiches-pratiques/immatriculation-avec-atom', {
    fr: {
      title: french.title,
      description: french.description,
      keywords: [
        'ATOM DGI',
        'ATOM cameroun',
        'immatriculation fiscale cameroun',
        'ré-immatriculation ATOM',
        'NIU cameroun',
        'Harmony DGI',
      ],
      openGraph: {
        title: shareTitle,
        description: french.description,
        type: 'article',
        siteName: 'Legal Cameroun',
        images: [shareImage],
      },
      twitter: {
        card: 'summary_large_image',
        title: shareTitle,
        description: french.description,
        images: [shareImage.url],
      },
    },
    en: {
      title: englishTitle,
      description: englishDescription,
      keywords: [
        'ATOM DGI',
        'ATOM cameroon',
        'tax registration cameroon',
        'ATOM re-registration',
        'NIU cameroon',
        'Harmony DGI',
      ],
      // The new share image is in French: the English page keeps the site's default image.
      openGraph: {
        title: 'ATOM DGI Cameroon: tax registration step by step',
        description: englishDescription,
        type: 'article',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'ATOM DGI Cameroon: tax registration step by step',
        description: englishDescription,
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
      {lang === 'fr' && fiche.updatedOn && <AtomArticleJsonLd dateModified={fiche.updatedOn} />}
      {fiche.faq && <FaqJsonLd items={fiche.faq.items} lang={lang} />}
      <FichePageTemplate fiche={fiche} />
    </>
  );
}
