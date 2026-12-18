import { Metadata } from 'next';
import SimulateurPageTemplate from '@/components/simulateurs/SimulateurPageTemplate';
import TVASimulator from '@/components/simulateurs/TVASimulator';
import TvaPageContent from '@/components/simulateurs/TvaPageContent';
import SimulateurTvaJsonLd from '@/components/seo/SimulateurTvaJsonLd';
import { getRequestLanguage } from '@/lib/lang';
import { createPageMetadata } from '@/lib/seo-utils';

// Titles, descriptions and texts come from the SEO brief of 2026-12-18
// ("Simulateur de TVA – optimisation SEO et contenu de la page"). The title and the
// meta description stay within what Google shows in full (60 and 155 characters).
const shareImage = {
  url: '/images/og-simulateur-tva.png',
  width: 1200,
  height: 630,
  alt: 'Simulateur de calcul de la TVA au Cameroun – Legal Cameroun',
};

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata('/simulateurs/tva', {
    fr: {
      title: 'TVA au Cameroun 2026 : taux 19,25 % et calcul HT/TTC gratuit',
      description:
        'Calculez gratuitement la TVA au Cameroun : passage HT/TTC, TVA collectée et déductible au taux de 19,25 %. Exemples chiffrés et règles 2026.',
      keywords: ['calculateur TVA cameroun', 'TVA 19.25%', 'taxe valeur ajoutée Cameroun', 'TVA nette', 'crédit TVA', 'DGI Cameroun'],
      openGraph: {
        title: 'Calcul de la TVA au Cameroun : simulateur HT/TTC gratuit',
        description:
          'Passez du HT au TTC et calculez la TVA collectée, déductible et à reverser au taux de 19,25 %, en quelques secondes.',
        type: 'website',
        siteName: 'Legal Cameroun',
        images: [shareImage],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Calcul de la TVA au Cameroun : simulateur HT/TTC gratuit',
        description:
          'Passez du HT au TTC et calculez la TVA collectée, déductible et à reverser au taux de 19,25 %, en quelques secondes.',
        images: [shareImage.url],
      },
    },
    en: {
      title: 'Cameroon VAT Calculator 2026: 19.25% Rate, Net to Gross',
      description:
        'Calculate VAT in Cameroon in seconds: net to gross, output and input VAT at the 19.25% rate. Free calculator with worked examples, updated for 2026.',
      keywords: ['VAT calculator cameroon', 'VAT 19.25%', 'value added tax cameroon', 'net VAT', 'VAT credit', 'DGI Cameroon'],
      openGraph: {
        title: 'Cameroon VAT Calculator 2026: 19.25% Rate, Net to Gross',
        description:
          'Calculate VAT in Cameroon in seconds: net to gross, output and input VAT at the 19.25% rate. Free calculator with worked examples, updated for 2026.',
        type: 'website',
        siteName: 'Legal Cameroun',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Cameroon VAT Calculator 2026: 19.25% Rate, Net to Gross',
        description:
          'Calculate VAT in Cameroon in seconds: net to gross, output and input VAT at the 19.25% rate. Free calculator with worked examples, updated for 2026.',
      },
    },
  });
}

export default async function TVAPage() {
  // The guide under the tool and its structured data exist in French only.
  const lang = await getRequestLanguage();
  const isFrench = lang === 'fr';

  return (
    <>
      {isFrench && <SimulateurTvaJsonLd />}
      <SimulateurPageTemplate
        // \u00a0 is a non-breaking space: "%" and ":" never start a new line on their own.
        title={{ fr: 'Calcul de la TVA au Cameroun (taux 19,25\u00a0%)', en: 'Cameroon VAT Calculator (19.25% rate)' }}
        shortTitle={{ fr: 'TVA', en: 'VAT' }}
        description={{
          fr: 'Saisissez vos montants\u00a0: le simulateur calcule la TVA collectée, la TVA déductible et la TVA nette à reverser, au taux camerounais de 19,25\u00a0%.',
          en: 'Calculate your VAT collected on sales, deductible on purchases, and determine the net balance or VAT credit.',
        }}
        afterContent={isFrench ? <TvaPageContent /> : undefined}
      >
        <TVASimulator />
      </SimulateurPageTemplate>
    </>
  );
}
