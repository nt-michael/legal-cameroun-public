import { tvaFaq } from '@/lib/simulateur-tva-faq';
import { absoluteUrl } from '@/lib/site-config';

// Structured data of the VAT simulator page, as written in the SEO brief of 2026-12-18:
// the tool (WebApplication), the breadcrumb (BreadcrumbList) and the FAQ (FAQPage).
// The FAQ is built from the same list as the questions shown on the page, so the two
// cannot drift apart. French only, like the page text.
export default function SimulateurTvaJsonLd() {
  const pageUrl = absoluteUrl('/simulateurs/tva');

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Simulateur de calcul de la TVA au Cameroun',
        url: pageUrl,
        description:
          'Calculez la TVA au Cameroun au taux de 19,25 % : passage HT/TTC, TVA collectée, TVA déductible et TVA à décaisser.',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Tous (navigateur web)',
        inLanguage: 'fr',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'XAF' },
        provider: { '@type': 'Organization', name: 'Legal Cameroun', url: absoluteUrl('/') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Simulateurs', item: absoluteUrl('/simulateurs') },
          { '@type': 'ListItem', position: 3, name: 'Calcul de la TVA', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: tvaFaq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so that no text can ever close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
