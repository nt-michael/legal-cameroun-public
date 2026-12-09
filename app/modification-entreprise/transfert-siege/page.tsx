import { Metadata } from 'next';
import TransfertSiegeContent from './TransfertSiegeContent';
import FaqJsonLd from '@/components/seo/FaqJsonLd';
import { transfertSiegeFaq } from '@/lib/faq/transfert-siege';
import { getRequestLanguage } from '@/lib/lang';
import { createPageMetadata } from '@/lib/seo-utils';

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata('/modification-entreprise/transfert-siege', {
    fr: {
      title: "Transfert de Siège Social au Cameroun | Changement d'Adresse Société",
      description: "Transférez le siège social de votre entreprise au Cameroun en toute sérénité. Accompagnement complet, publication légale et mise à jour RCCM incluses.",
      keywords: ['transfert siège social cameroun', "changement adresse entreprise cameroun", 'déménagement siège société', 'RCCM Cameroun', 'modification statuts'],
      openGraph: {
        title: "Transfert de Siège Social au Cameroun | Changement d'Adresse Société",
        description: "Transférez le siège social de votre entreprise au Cameroun en toute sérénité. Accompagnement complet, publication légale et mise à jour RCCM incluses.",
        type: 'website',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: "Transfert de Siège Social au Cameroun | Changement d'Adresse Société",
        description: "Transférez le siège social de votre entreprise au Cameroun en toute sérénité. Accompagnement complet, publication légale et mise à jour RCCM incluses.",
      },
    },
    en: {
      title: 'Registered Office Transfer in Cameroon | Legal Cameroun',
      description: "Transfer your company's registered office in Cameroon. Fast and legally compliant.",
      keywords: ['registered office transfer cameroon', 'company address change cameroon', 'move company office', 'RCCM Cameroon', 'articles amendment'],
      openGraph: {
        title: 'Registered Office Transfer in Cameroon | Legal Cameroun',
        description: "Transfer your company's registered office in Cameroon. Fast and legally compliant.",
        type: 'website',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Registered Office Transfer in Cameroon | Legal Cameroun',
        description: "Transfer your company's registered office in Cameroon. Fast and legally compliant.",
      },
    },
  });
}

export default async function TransfertSiegePage() {
  const lang = await getRequestLanguage();

  return (
    <>
      <FaqJsonLd items={transfertSiegeFaq} lang={lang} />
      <TransfertSiegeContent />
    </>
  );
}
