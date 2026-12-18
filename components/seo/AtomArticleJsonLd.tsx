import { absoluteUrl } from '@/lib/site-config';

// Structured data of the ATOM fiche, as written in the SEO brief "Page ATOM DGI – optimisation
// SEO et contenu à ajouter" (Chimène, 2026-12-18): the guide as an Article, with its review
// date, and the breadcrumb. The FAQ has its own block (FaqJsonLd, built from the same list as
// the visible FAQ). French only, like the brief.
//
// datePublished: the brief leaves it to fill in. 2026-02-02 is the first commit of the page
// in this repository, the earliest date we can prove.
const DATE_PUBLISHED = '2026-02-02';

export default function AtomArticleJsonLd({ dateModified }: { dateModified: string }) {
  const pageUrl = absoluteUrl('/fiches-pratiques/immatriculation-avec-atom');
  const legalCameroun = { '@type': 'Organization', name: 'Legal Cameroun', url: absoluteUrl('/') };

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: "ATOM DGI Cameroun : l'immatriculation fiscale étape par étape",
        description:
          'Inscription sur ATOM (DGI) pas à pas : création du compte, obtention du NIU, redevance de 1 000 FCFA, connexion et blocages fréquents.',
        inLanguage: 'fr',
        mainEntityOfPage: pageUrl,
        image: absoluteUrl('/images/og/atom-dgi.jpg'),
        datePublished: DATE_PUBLISHED,
        dateModified,
        author: legalCameroun,
        publisher: legalCameroun,
        about: ['Immatriculation fiscale', "Numéro d'identifiant unique (NIU)", 'Plateforme ATOM de la DGI'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Fiches pratiques', item: absoluteUrl('/fiches-pratiques') },
          { '@type': 'ListItem', position: 3, name: 'Immatriculation sur ATOM', item: pageUrl },
        ],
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
