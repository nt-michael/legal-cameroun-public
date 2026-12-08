import type { NextConfig } from "next";

// The old WordPress site published articles at the root (/<slug>/). The new site serves
// them at /actualite/<slug>. Google still crawls the old addresses, so they redirect
// permanently. The switch date is unknown, so every article published up to December 2026
// is listed. Later articles never had a root URL, so the list does not need to grow.
//
// These root paths are reserved: a redirect wins over a page, so a page created later at
// one of them would never be served. If an article slug changes in WordPress, update it here.
// Old archives (by date, author, category) and feeds have no equivalent and stay 404 on purpose.
const OLD_ROOT_ARTICLE_SLUGS = [
  'acheter-des-actions-au-cameroun-comment-acheter-pour-les-debutants',
  'assurance-et-conformite-le-couple-gagnant',
  'cameroun-un-paradis-fiscal-pour-les-startups-innovantes',
  'choisir-la-forme-juridique-de-son-entreprise',
  'comment-attirer-des-investisseurs-etrangers-dans-son-entreprise-camerounaise',
  'comment-creer-une-entreprise-au-cameroun-les-etapes-cles',
  'comment-proteger-vos-donnees-et-contrats-en-ligne',
  'comment-rediger-une-procuration-au-cameroun',
  'contrat-entre-associes',
  'creer-une-holding-au-cameroun-quels-avantages-pour-les-entrepreneurs',
  'developpement-durable-les-entreprises-camerounaises-donnent-lexemple',
  'droit-des-affaires-au-cameroun-guide-complet-pour-les-entrepreneurs',
  'finance-law-2025-a-new-era-for-cameroons-economy',
  'financement-des-entreprises-au-cameroun',
  'financement-des-entreprises-au-cameroun-2',
  'gouvernance-et-ethique-des-affaires',
  'guide-pratique-de-letablissement-a-la-societe-au-cameroun',
  'je-viens-dembaucher-mon-premer-employe-que-dois-je-faire-a-la-cnps',
  'la-fermeture-de-votre-entreprise',
  'la-protection-de-la-propriete-intellectuelle-au-cameroun',
  'la-responsabilite-sociale-et-juridique-de-lentreprise',
  'lancer-une-entreprise-au-cameroun-les-etapes-essentielles',
  'le-ceo-face-a-la-responsabilite-penale',
  'le-cout-de-linformel',
  'le-financement-des-projets-entrepreneuriaux-au-cameroun',
  'le-leadership-juridique-du-futur',
  'le-role-du-daf-dans-la-conformite',
  'le-silence-face-au-fisc',
  'legaltech-africaine-2026-cameroun',
  'les-avantages-fiscaux-pour-les-entrepreneurs-au-cameroun',
  'les-contrats-de-partenariat-public-prive-ppp',
  'les-erreurs-a-eviter-lors-de-la-creation-dune-entreprise-en-afrique-subsaharienne',
  'les-obligations-comptables-des-entreprises',
  'les-obligations-sociales-et-fiscales-des-entreprises-au-cameroun',
  'les-principaux-defis-de-lentrepreneuriat-au-cameroun-et-comment-les-surmonter',
  'limportance-de-la-gestion-des-ressources-humaines-dans-les-pme-camerounaises',
  'limportance-de-laudit-juridique-annuel',
  'notaire-definition-le-role-comment-faire-pour-devenir',
  'nouvelle-loi-camerounaise-sur-la-protection-des-donnees-enjeux-pour-les-entreprises',
  'prix-de-transfert-au-cameroun-le-nouveau-terrain-de-chasse-de-ladministration-fiscale',
  'rappel-aux-contribuables-non-professionnels-au-cameroun',
  'reforme-cnps-quelles-consequences-pour-les-dirigeants-dentreprises',
  'reglement-des-litiges-a-lere-du-numerique-les-mard-un-atout-strategique-pour-les-entreprises',
  'rgpd-cybersecurite-et-entreprises-africaines-quatre-verites-a-ne-pas-ignorer',
  'siege-social-definition-exemples-comment-declarer-et-changer',
  'simplifiez-vos-demarches-administratives-et-juridiques-au-cameroun',
  'simplifiez-votre-vie-declarez-vos-impots-en-ligne-avec-la-dgi',
  'startups-au-cameroun-un-soutien-vital-pour-les-startups',
  'teledeclarations-et-mise-en-service-du-module-e-billing-par-la-dgi',
];

// Old WordPress pages that have a clear equivalent on the new site. Old articles still link
// to most of them.
const OLD_PAGES: Record<string, string> = {
  '/creation-d-entreprise': '/creation-entreprise',
  '/creation-sas': '/creation-entreprise/sas',
  '/creation-sarl': '/creation-entreprise/sarl',
  '/creation-eurl': '/creation-entreprise/sarlu',
  '/creation-association': '/creation-entreprise/association',
  '/dissolution-societe': '/modification-entreprise/dissolution',
  '/transfert-siege-social': '/modification-entreprise/transfert-siege',
  '/modification-des-statuts': '/modification-entreprise',
  '/immatriculation-avec-atom': '/fiches-pratiques/immatriculation-avec-atom',
  '/presentation-societe-etablissement': '/fiches-pratiques/presentation-societe-etablissement',
  '/news': '/actualite',
  '/contact-us': '/contact',
  // Old address of an article that is now unpublished (a draft in WordPress). It points to
  // the published article on the same subject. Update this rule if the draft is published again.
  '/obligations-fiscales-et-sociales-des-entreprises-au-cameroun-guide-complet-2024':
    '/actualite/les-obligations-sociales-et-fiscales-des-entreprises-au-cameroun',
};

// Each old address exists in French and under /en.
function withEnglish(source: string, destination: string) {
  return [
    { source, destination, permanent: true },
    { source: `/en${source}`, destination: `/en${destination}`, permanent: true },
  ];
}

// The local WordPress (the "Local" app) only exists on a developer's machine. Its images are
// allowed in development only, so the production configuration stays exactly as it was.
const isDevelopment = process.env.NODE_ENV === 'development';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...OLD_ROOT_ARTICLE_SLUGS.flatMap((slug) => withEnglish(`/${slug}`, `/actualite/${slug}`)),
      ...Object.entries(OLD_PAGES).flatMap(([from, to]) => withEnglish(from, to)),
    ];
  },
  images: {
    // Next.js refuses to load images from a local address unless told otherwise.
    dangerouslyAllowLocalIP: isDevelopment,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'legalcameroun.com',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'www.legalcameroun.com',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'live.legalcameroun.com',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'staging.legalcameroun.com',
        pathname: '/wp-content/uploads/**',
      },
      ...(isDevelopment
        ? [{ protocol: 'https' as const, hostname: 'legalcameroun.local', pathname: '/wp-content/uploads/**' }]
        : []),
      {
        protocol: 'https',
        hostname: 'secure.gravatar.com',
      },
    ],
  },
};

export default nextConfig;
