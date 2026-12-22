import { salaireFaq } from '@/lib/simulateur-salaire-faq';
import { absoluteUrl } from '@/lib/site-config';

// Structured data of the salary simulator page, as written in the SEO brief of 2026-12-22:
// the tool (WebApplication), the breadcrumb (BreadcrumbList) and the FAQ (FAQPage).
// The FAQ is built from the same list as the questions shown on the page, so the two
// cannot drift apart. French only, like the page text.
export default function SimulateurSalaireJsonLd() {
  const pageUrl = absoluteUrl('/simulateurs/salaire');

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Simulateur de calcul du salaire net au Cameroun',
        url: pageUrl,
        description:
          'Calculez le salaire net à partir du brut au Cameroun : cotisations CNPS, IRPP, CAC, Crédit foncier, RAV, TDL et coût total employeur, selon les barèmes 2026.',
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
          { '@type': 'ListItem', position: 3, name: 'Calcul du salaire net', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: salaireFaq.map((item) => ({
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
