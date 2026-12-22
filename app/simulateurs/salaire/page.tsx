import { Metadata } from 'next';
import SimulateurPageTemplate from '@/components/simulateurs/SimulateurPageTemplate';
import SalaireSimulator from '@/components/simulateurs/SalaireSimulator';
import SalairePageContent from '@/components/simulateurs/SalairePageContent';
import SimulateurSalaireJsonLd from '@/components/seo/SimulateurSalaireJsonLd';
import { getRequestLanguage } from '@/lib/lang';
import { createPageMetadata } from '@/lib/seo-utils';

// Titles, descriptions and texts come from the SEO brief of 2026-12-22
// ("Simulateur de salaire – optimisation SEO et contenu de la page"). The title and the
// meta description stay within what Google shows in full (60 and 155 characters).
// WordPress (menu "LC SEO") also holds a title and a description for this page, and they
// win over the ones below: change both places together.
const shareImage = {
  url: '/images/og-simulateur-salaire.png',
  width: 1200,
  height: 630,
  alt: 'Simulateur de calcul du salaire net au Cameroun – Legal Cameroun',
};

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata('/simulateurs/salaire', {
    fr: {
      title: 'Calcul salaire net Cameroun 2026 : brut en net, CNPS, IRPP',
      description:
        'Passez du salaire brut au net en quelques secondes : CNPS, IRPP, CAC, RAV et coût employeur. Simulateur gratuit, à jour des barèmes 2026.',
      keywords: ['simulateur salaire cameroun', 'salaire net cameroun', 'CNPS 2026', 'IRPP cameroun', 'coût employeur', 'charges sociales cameroun'],
      openGraph: {
        title: 'Calcul du salaire net au Cameroun : simulateur gratuit 2026',
        description:
          'Salaire brut, retenues CNPS et IRPP, net à payer et coût employeur : faites le calcul en 10 secondes.',
        type: 'website',
        siteName: 'Legal Cameroun',
        images: [shareImage],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Calcul du salaire net au Cameroun : simulateur gratuit 2026',
        description:
          'Salaire brut, retenues CNPS et IRPP, net à payer et coût employeur : faites le calcul en 10 secondes.',
        images: [shareImage.url],
      },
    },
    en: {
      title: 'Cameroon Salary Calculator 2026: Gross to Net (CNPS, IRPP)',
      description:
        'Calculate your take-home pay in Cameroon: CNPS pension, IRPP income tax, CAC and employer cost. Free calculator, updated for 2026.',
      keywords: ['salary simulator cameroon', 'net salary cameroon', 'CNPS 2026', 'income tax cameroon', 'employer cost', 'social charges cameroon'],
      openGraph: {
        title: 'Cameroon Salary Calculator 2026: Gross to Net (CNPS, IRPP)',
        description:
          'Calculate your take-home pay in Cameroon: CNPS pension, IRPP income tax, CAC and employer cost. Free calculator, updated for 2026.',
        type: 'website',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Cameroon Salary Calculator 2026: Gross to Net (CNPS, IRPP)',
        description:
          'Calculate your take-home pay in Cameroon: CNPS pension, IRPP income tax, CAC and employer cost. Free calculator, updated for 2026.',
      },
    },
  });
}

export default async function SalairePage() {
  // The guide under the tool and its structured data exist in French only.
  const lang = await getRequestLanguage();
  const isFrench = lang === 'fr';

  return (
    <>
      {isFrench && <SimulateurSalaireJsonLd />}
      <SimulateurPageTemplate
        title={{ fr: 'Calcul du salaire net au Cameroun (brut en net 2026)', en: 'Cameroon Salary Calculator: Gross to Net Pay' }}
        shortTitle={{ fr: 'Salaire', en: 'Salary' }}
        description={{
          // \u00a0 is a non-breaking space: ":" never starts a new line on its own.
          fr: 'Saisissez votre salaire brut mensuel\u00a0: le simulateur calcule votre salaire net, chaque retenue (CNPS, IRPP, CAC, Crédit foncier, RAV, TDL) et le coût total pour l’employeur, selon les barèmes 2026.',
          en: 'Calculate the net salary to receive and the total employer cost including all contributions and taxes.',
        }}
        afterContent={isFrench ? <SalairePageContent /> : undefined}
      >
        <SalaireSimulator />
      </SimulateurPageTemplate>
    </>
  );
}
