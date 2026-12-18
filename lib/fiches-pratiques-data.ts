// Fiches Pratiques Data
// Content for the practical guides section - Legal Cameroun

import type { FAQItem } from '@/lib/creation-data';
import { atomFaq } from '@/lib/faq/immatriculation-atom';
import { BilingualText } from '@/lib/translations';

export interface FichePratique {
  slug: string;
  title: BilingualText;
  shortTitle: BilingualText;
  description: BilingualText;
  icon: 'scale' | 'building' | 'laptop' | 'calendar';
  /**
   * Optional date of the last review, as YYYY-MM-DD. Shown under the title ("Mis à jour le
   * 18 décembre 2026") and given to search engines as dateModified. Change it at each review.
   */
  updatedOn?: string;
  heroIntro: BilingualText;
  content: FicheContent[];
  /** Optional FAQ, shown after the content, with its FAQPage markup (see the fiche's page.tsx). */
  faq?: FicheFaq;
  /** Optional blocks shown after the FAQ (for example the sources). */
  contentAfterFaq?: FicheContent[];
  resources: FicheResource[];
  ctaTitle: BilingualText;
  ctaDescription: BilingualText;
  ctaButtonText: BilingualText;
  ctaButtonHref: string;
  image?: string;
  imageAlt?: BilingualText;
}

/**
 * Texts of a block follow the FAQ writing rules of lib/faq-answer.ts: **text** = bold,
 * [text](address) = a link to a page of the site ("/devis") or a full https address.
 */
export interface FicheContent {
  type: 'heading' | 'paragraph' | 'list' | 'steps' | 'table' | 'buttons' | 'accordion';
  /** Heading text, accordion question, or the caption a screen reader gives a table. */
  title?: BilingualText;
  text?: BilingualText;
  /** 'list' = bullets, 'steps' = numbered steps. */
  items?: BilingualText[];
  /** 'table': the first row is the header row. */
  rows?: BilingualText[][];
  buttons?: FicheButton[];
}

export interface FicheButton {
  text: BilingualText;
  /**
   * A page of the site ("/devis") or a full https address (opens in a new tab). A WhatsApp
   * address (wa.me) gets WhatsApp's green and logo, as in the articles.
   */
  href: string;
}

export interface FicheFaq {
  title: BilingualText;
  items: FAQItem[];
}

export interface FicheResource {
  title: BilingualText;
  url: string;
  type: 'pdf' | 'ppt' | 'video';
  language?: string;
}
const WC_SITE_URL = process.env.WC_SITE_URL;
// Hub page data
export const fichesHubData = {
  hero: {
    badge: {
      fr: 'Ressources Gratuites',
      en: 'Free Resources',
    },
    title: {
      fr: 'Fiches Pratiques',
      en: 'Practical Guides',
    },
    subtitle: {
      fr: 'Guides simples, clairs et concrets pour vos démarches juridiques & fiscales au Cameroun.',
      en: 'Simple, clear, and practical guides for your legal & tax procedures in Cameroon.',
    },
    description: {
      fr: 'Téléchargez, consultez, appliquez — tout est fait pour vous faciliter la vie d\'entrepreneur.',
      en: 'Download, read, apply — everything is designed to make your life as an entrepreneur easier.',
    },
  },
  footer: {
    text: {
      fr: 'Ces fiches sont offertes par Legal Cameroun (RODEC Conseils – Douala, Paris, Cotonou).',
      en: 'These guides are provided by Legal Cameroun (RODEC Conseils – Douala, Paris, Cotonou).',
    },
    question: {
      fr: 'Besoin d\'accompagnement personnalisé ?',
      en: 'Need personalized support?',
    },
    primaryCta: {
      text: {
        fr: 'Réserver une consultation',
        en: 'Book a consultation',
      },
      href: '/prendre-un-rendez-vous',
    },
    secondaryCta: {
      text: {
        fr: 'Demander un devis',
        en: 'Request a quote',
      },
      href: '/contact#formulaire',
    },
  },
};

// Individual fiches data
export const fichesPratiques: FichePratique[] = [
  {
    slug: 'prix-des-transferts',
    title: {
      fr: 'Les Règles Camerounaises sur les Prix de Transfert',
      en: 'Cameroonian Transfer Pricing Rules',
    },
    shortTitle: {
      fr: 'Prix de Transfert',
      en: 'Transfer Pricing',
    },
    description: {
      fr: 'Avant et après l\'adhésion à l\'OCDE – Guide pratique complet.',
      en: 'Before and after OECD membership – Complete practical guide.',
    },
    icon: 'scale',
    heroIntro: {
      fr: 'Avant et après l\'adhésion à l\'OCDE – Un guide essentiel pour les groupes et opérations transfrontalières.',
      en: 'Before and after OECD membership – An essential guide for cross-border groups and operations.',
    },
    content: [
      {
        type: 'heading',
        title: {
          fr: 'Inclus dans le guide',
          en: 'Included in the guide',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: 'Limitation du taux de déductibilité des charges financières',
            en: 'Limitation on the deductibility rate of financial charges',
          },
          {
            fr: 'Limitation des déductibilités des autres opérations transfrontalières',
            en: 'Limitation on the deductibility of other cross-border transactions',
          },
          {
            fr: 'Obligation de déclaration annuelle des prix de transfert',
            en: 'Annual transfer pricing reporting obligation',
          },
          {
            fr: 'Documentation des prix de transfert',
            en: 'Transfer pricing documentation',
          },
          {
            fr: 'Évolution des règles camerounaises (avant/après OCDE)',
            en: 'Evolution of Cameroonian rules (before/after OECD)',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: 'Ce guide vous aide à comprendre les implications fiscales des transactions entre entreprises liées et les obligations déclaratives qui en découlent au Cameroun.',
          en: 'This guide helps you understand the tax implications of transactions between related companies and the resulting reporting obligations in Cameroon.',
        },
      },
    ],
    resources: [
      {
        title: {
          fr: 'Télécharger le Guide PDF – Les Règles Camerounaises sur les Prix de Transfert',
          en: 'Download the PDF Guide – Cameroonian Transfer Pricing Rules',
        },
        url: `${WC_SITE_URL}/wp-content/uploads/Les-Regles-Camerounaises-sur-les-Prix-de-Transfert.pdf`,
        type: 'pdf',
      },
    ],
    ctaTitle: {
      fr: 'Des opérations internationales ?',
      en: 'International operations?',
    },
    ctaDescription: {
      fr: 'Nos experts vous aident à être conforme aux règles de prix de transfert.',
      en: 'Our experts help you comply with transfer pricing rules.',
    },
    ctaButtonText: {
      fr: 'Obtenir un accompagnement personnalisé',
      en: 'Get personalized support',
    },
    ctaButtonHref: '/contact#formulaire',
  },
  {
    slug: 'presentation-societe-etablissement',
    title: {
      fr: 'Société ou Établissement : Ce qu\'il faut savoir pour choisir',
      en: 'Company or Branch: What you need to know to choose',
    },
    shortTitle: {
      fr: 'Société vs Établissement',
      en: 'Company vs Branch',
    },
    description: {
      fr: 'Avantages, inconvénients, définitions – pour faire le bon choix dès le départ.',
      en: 'Advantages, disadvantages, definitions – to make the right choice from the start.',
    },
    icon: 'building',
    heroIntro: {
      fr: 'Définitions claires, avantages, inconvénients – pour lancer votre activité sans regret.',
      en: 'Clear definitions, advantages, disadvantages – to launch your business with no regrets.',
    },
    content: [
      {
        type: 'accordion',
        title: {
          fr: 'Définition d\'une Société',
          en: 'Definition of a Company',
        },
        text: {
          fr: 'Une société est une personne morale distincte de ses associés. Elle dispose de sa propre personnalité juridique, d\'un patrimoine propre et d\'une responsabilité généralement limitée aux apports. Elle peut contracter, ester en justice et être propriétaire de biens en son nom propre.',
          en: 'A company is a legal entity separate from its shareholders. It has its own legal personality, its own assets, and liability generally limited to contributions. It can enter into contracts, take legal action, and own property in its own name.',
        },
      },
      {
        type: 'accordion',
        title: {
          fr: 'Définition d\'un Établissement',
          en: 'Definition of a Branch',
        },
        text: {
          fr: 'Un établissement (ou succursale) est une extension d\'une entreprise existante. Il n\'a pas de personnalité juridique propre et dépend entièrement de la société mère. C\'est un centre d\'activité permanent mais sans autonomie juridique.',
          en: 'A branch (or establishment) is an extension of an existing company. It has no legal personality of its own and depends entirely on the parent company. It is a permanent center of activity but without legal autonomy.',
        },
      },
      {
        type: 'heading',
        title: {
          fr: 'Avantages de la Société',
          en: 'Advantages of a Company',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: 'Protection du patrimoine personnel des associés',
            en: 'Protection of shareholders\' personal assets',
          },
          {
            fr: 'Crédibilité renforcée auprès des investisseurs et partenaires',
            en: 'Enhanced credibility with investors and partners',
          },
          {
            fr: 'Possibilité d\'accueillir des associés et de lever des fonds',
            en: 'Ability to welcome partners and raise funds',
          },
          {
            fr: 'Pérennité de l\'activité indépendante des fondateurs',
            en: 'Business continuity independent of the founders',
          },
        ],
      },
      {
        type: 'heading',
        title: {
          fr: 'Avantages de l\'Établissement',
          en: 'Advantages of a Branch',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: 'Simplicité des formalités de création',
            en: 'Simplicity of incorporation formalities',
          },
          {
            fr: 'Coûts de constitution réduits',
            en: 'Reduced formation costs',
          },
          {
            fr: 'Flexibilité opérationnelle',
            en: 'Operational flexibility',
          },
          {
            fr: 'Pas de capital minimum requis',
            en: 'No minimum capital required',
          },
        ],
      },
      {
        type: 'heading',
        title: {
          fr: 'Inconvénients de l\'Établissement',
          en: 'Disadvantages of a Branch',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: 'Responsabilité illimitée de la maison mère',
            en: 'Unlimited liability of the parent company',
          },
          {
            fr: 'Pas de personnalité juridique propre',
            en: 'No separate legal personality',
          },
          {
            fr: 'Dépendance totale envers la société mère',
            en: 'Total dependence on the parent company',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: 'Le choix entre société et établissement dépend de votre projet, de sa taille et de vos ambitions. Pour un projet de long terme avec des investisseurs potentiels, la société est souvent préférable. Pour une activité temporaire ou exploratoire, l\'établissement peut suffire.',
          en: 'The choice between a company and a branch depends on your project, its size, and your ambitions. For a long-term project with potential investors, a company is often preferable. For a temporary or exploratory activity, a branch may suffice.',
        },
      },
    ],
    resources: [
      {
        title: {
          fr: 'Télécharger le Guide PDF – Comment choisir entre Société et Établissement',
          en: 'Download the PDF Guide – How to choose between Company and Branch',
        },
        url: `${WC_SITE_URL}/wp-content/uploads/Comment-choisir-entre-Societe-et-Etablissement-Ce-quil-faut-savoir.pdf`,
        type: 'pdf',
      },
    ],
    ctaTitle: {
      fr: 'Indécis ?',
      en: 'Undecided?',
    },
    ctaDescription: {
      fr: 'Parlons-en ensemble pour faire le meilleur choix pour votre situation.',
      en: 'Let\'s discuss it together to make the best choice for your situation.',
    },
    ctaButtonText: {
      fr: 'Réserver une consultation',
      en: 'Book a consultation',
    },
    ctaButtonHref: '/prendre-un-rendez-vous',
  },
  {
    slug: 'immatriculation-avec-atom',
    // French text: the Word document "ATOM DGI réussir votre ré-immatriculation avant 2027"
    // (December 2026), word for word except "(blocs 1 à 3)" written "(étapes 1 à 3)" and the
    // source still missing its reference, left out. English text: a translation of the French,
    // not reviewed by a lawyer. ATOM screen labels stay as the platform shows them, with their
    // meaning in brackets when they are in French.
    // Dates: the text is written for the switch to ATOM before 31 December 2026; update it after.
    title: {
      fr: "ATOM DGI Cameroun : l'immatriculation fiscale étape par étape",
      en: 'ATOM DGI Cameroon: tax registration step by step',
    },
    shortTitle: {
      fr: 'Guide ATOM',
      en: 'ATOM Guide',
    },
    description: {
      fr: 'Étapes détaillées pour s\'enregistrer et déclarer via le nouveau système DGI. Inclut versions PDF + PPT + anglaise.',
      en: 'Detailed steps to register and file via the new DGI system. Includes PDF + PPT + English versions.',
    },
    icon: 'laptop',
    updatedOn: '2026-12-18',
    heroIntro: {
      fr: "Depuis le 1er juillet 2026, le NIU s'obtient sur ATOM, la plateforme d'immatriculation en ligne de la Direction générale des impôts qui remplace Harmony. Votre entreprise est déjà immatriculée sur Harmony ? Vous avez jusqu'au 31 décembre 2026 pour vous ré-immatriculer sur ATOM. Avec les bons documents sous la main, la démarche va vite : ce guide vous accompagne pas à pas dans votre démarche.",
      en: "Since 1 July 2026, the NIU (tax identification number) is obtained on ATOM, the online registration platform of the Directorate General of Taxation (DGI), which replaces Harmony. Is your business already registered on Harmony? You have until 31 December 2026 to re-register on ATOM. With the right documents at hand, the procedure is quick: this guide takes you through it step by step.",
    },
    content: [
      {
        type: 'heading',
        title: { fr: "Qu'est-ce qu'ATOM et que remplace-t-il ?", en: 'What is ATOM and what does it replace?' },
      },
      {
        type: 'paragraph',
        text: {
          fr: "ATOM est la plateforme d'immatriculation en ligne de la DGI, accessible sur atom.dgi.cm. Depuis le portail impots.cm, on y accède par le lien « **e-Registration** », qui redirige via immatriculation.dgi.cm.",
          en: "ATOM is the DGI's online registration platform, available at atom.dgi.cm. From the impots.cm portal, you reach it through the “**e-Registration**” link, which redirects via immatriculation.dgi.cm.",
        },
      },
      {
        type: 'paragraph',
        text: { fr: 'Elle remplace Harmony selon le calendrier suivant :', en: 'It replaces Harmony according to the following timetable:' },
      },
      {
        type: 'table',
        title: { fr: 'Calendrier du passage de Harmony à ATOM', en: 'Timetable of the switch from Harmony to ATOM' },
        rows: [
          [
            { fr: 'Date', en: 'Date' },
            { fr: 'Ce qui change concrètement', en: 'What actually changes' },
          ],
          [
            { fr: '30 juin 2026', en: '30 June 2026' },
            { fr: 'Fin des immatriculations sur Harmony', en: 'End of registrations on Harmony' },
          ],
          [
            { fr: '1er juillet 2026', en: '1 July 2026' },
            { fr: 'ATOM devient obligatoire pour toute nouvelle immatriculation', en: 'ATOM becomes mandatory for every new registration' },
          ],
          [
            { fr: '31 décembre 2026', en: '31 December 2026' },
            {
              fr: 'Fin du délai de ré-immatriculation pour les contribuables déjà inscrits sur Harmony',
              en: 'End of the re-registration period for taxpayers already registered on Harmony',
            },
          ],
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: "Après le 31 décembre 2026, seules les immatriculations réalisées sur ATOM seront reconnues. Mieux vaut ne pas attendre les derniers jours, quand la plateforme risque d'être très sollicitée.",
          en: 'After 31 December 2026, only registrations made on ATOM will be recognised. Better not to wait for the last few days, when the platform is likely to be very busy.',
        },
      },

      {
        type: 'heading',
        title: { fr: "Qui doit s'immatriculer sur ATOM, et dans quel délai ?", en: 'Who must register on ATOM, and by when?' },
      },
      { type: 'paragraph', text: { fr: 'En pratique, presque tout le monde :', en: 'In practice, almost everyone:' } },
      {
        type: 'list',
        items: [
          {
            fr: "**Vous créez votre entreprise ou devenez contribuable** depuis le 1er juillet 2026 : votre NIU s'obtient uniquement sur ATOM.",
            en: '**You are starting a business or becoming a taxpayer** since 1 July 2026: your NIU can only be obtained on ATOM.',
          },
          {
            fr: "**Vous êtes déjà immatriculé sur Harmony**, en tant qu'entreprise ou à titre personnel : vous devez rattacher votre NIU existant à un compte ATOM avant le 31 décembre 2026.",
            en: '**You are already registered on Harmony**, as a business or as an individual: you must link your existing NIU to an ATOM account before 31 December 2026.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: "La règle est posée par l'article L1 du Code général des impôts : toute personne physique ou morale qui exerce une activité économique, ou qui est soumise à un impôt, droit ou taxe, doit s'immatriculer dans les 15 jours ouvrables suivant le début de ses activités.",
          en: 'The rule is set by Article L1 of the General Tax Code (CGI): any individual or legal entity that carries out an economic activity, or that is liable to a tax, duty or levy, must register within 15 working days of starting its activities.',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Une modification importante (changement de dirigeant, d'activité, cession de parts) se déclare dans le même délai de 15 jours ouvrables, porté à 3 mois si elle intervient à l'étranger. Le défaut d'immatriculation expose à des amendes et à des redressements fiscaux.",
          en: 'A significant change (new manager, new activity, transfer of shares) must be declared within the same 15 working days, extended to 3 months if it takes place abroad. Failing to register exposes you to fines and tax reassessments.',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: 'Sans NIU, plusieurs démarches sont bloquées (article L1 bis du CGI) :',
          en: 'Without a NIU, several procedures are blocked (Article L1 bis of the CGI):',
        },
      },
      {
        type: 'list',
        items: [
          { fr: "**Banque** : ouverture d'un compte bancaire ou de microfinance.", en: '**Bank**: opening a bank or microfinance account.' },
          { fr: "**Assurance** : souscription d'un contrat.", en: '**Insurance**: taking out a policy.' },
          { fr: '**Eau et électricité** : abonnements.', en: '**Water and electricity**: subscriptions.' },
          {
            fr: '**Patrimoine et professions** : enregistrement foncier et licences des professions réglementées.',
            en: '**Property and professions**: land registration and licences for regulated professions.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: "Vous lancez votre première activité ? Les formalités préalables sont détaillées sur notre page [création d'entreprise](/creation-entreprise).",
          en: 'Starting your first business? The preliminary formalities are explained on our [company formation](/creation-entreprise) page.',
        },
      },

      {
        type: 'heading',
        title: { fr: "L'immatriculation sur ATOM, étape par étape", en: 'Registering on ATOM, step by step' },
      },
      {
        type: 'steps',
        items: [
          {
            fr: '**Accéder à la plateforme** : rendez-vous sur www.impots.cm et cliquez sur « e-Registration », qui redirige vers immatriculation.dgi.cm. Vous pouvez aussi aller directement sur atom.dgi.cm.',
            en: '**Go to the platform**: visit www.impots.cm and click “e-Registration”, which redirects to immatriculation.dgi.cm. You can also go straight to atom.dgi.cm.',
          },
          {
            fr: '**Créer le compte** : cliquez sur « Register », saisissez une adresse e-mail valide et un mot de passe (à confirmer), cochez « Je ne suis pas un robot », puis validez. Choisissez une adresse que vous consultez régulièrement.',
            en: "**Create the account**: click “Register”, enter a valid e-mail address and a password (to be confirmed), tick “I'm not a robot”, then confirm. Choose an address you check regularly.",
          },
          {
            fr: "**Activer le compte** : le message « votre compte a été créé avec succès » s'affiche. Ouvrez l'e-mail envoyé par « RDF SSO System » (objet : « Verify RDF SSO Account ») et cliquez sur le lien de confirmation. Pensez à vérifier vos courriers indésirables.",
            en: '**Activate the account**: a message says that your account has been created. Open the e-mail sent by “RDF SSO System” (subject: “Verify RDF SSO Account”) and click the confirmation link. Remember to check your spam folder.',
          },
          {
            fr: '**Choisir sa demande** : une fois connecté, le tableau de bord propose deux boutons : « New NIU request » pour une première immatriculation, « Request unmatched NIU » pour rattacher un NIU existant.',
            en: '**Choose your request**: once you are logged in, the dashboard offers two buttons: “New NIU request” for a first registration, “Request unmatched NIU” to link an existing NIU.',
          },
          {
            fr: '**Choisir son profil** : trois profils sont proposés : « Personne Physique avec Établissement », « Personne Physique sans établissement » et « Personne Morale ».',
            en: '**Choose your profile**: three profiles are offered: “Personne Physique avec Établissement” (individual with premises), “Personne Physique sans établissement” (individual without premises) and “Personne Morale” (legal entity).',
          },
          {
            fr: "**Remplir le formulaire d'identification** : identité, date et lieu de naissance, nationalité, adresse complète (région, département, ville, quartier), activité et contacts. Pour une personne morale, ajoutez la raison sociale, la forme juridique et le numéro RCCM.",
            en: '**Fill in the identification form**: identity, date and place of birth, nationality, full address (region, division, town, neighbourhood), activity and contact details. For a legal entity, add the company name, the legal form and the RCCM number.',
          },
          {
            fr: '**Téléverser les pièces et envoyer la demande** : ajoutez chaque pièce avec « Choose file », puis cliquez sur « Envoyer une demande ». Le système confirme la création du NIU.',
            en: '**Upload the documents and send the request**: add each document with “Choose file”, then click “Envoyer une demande” (send a request). The system confirms that the NIU has been created.',
          },
          {
            fr: "**Télécharger l'avis et payer la redevance** : le bouton « Télécharger l'avis d'immatriculation » génère l'avis, qui porte la redevance de 1 000 FCFA à régler.",
            en: "**Download the notice and pay the fee**: the “Télécharger l'avis d'immatriculation” button (download the registration notice) generates the notice, which shows the 1,000 FCFA fee to pay.",
          },
          {
            fr: "**Télécharger l'attestation** : une fois la redevance réglée, l'attestation se télécharge via le lien affiché au niveau de votre NIU, dans la barre de navigation. Conservez-la précieusement.",
            en: '**Download the certificate**: once the fee is paid, the certificate can be downloaded through the link shown next to your NIU, in the navigation bar. Keep it safe.',
          },
        ],
      },

      {
        type: 'heading',
        title: { fr: 'Quels documents fournir selon votre profil ?', en: 'Which documents should you provide for your profile?' },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Rassemblez vos documents avant de commencer : c'est le meilleur moyen d'aller au bout de la démarche en une seule fois. Scannez-les ou photographiez-les de façon bien lisible, en JPG ou PNG.",
          en: 'Gather your documents before you start: it is the best way to complete the procedure in one go. Scan or photograph them so that they are easy to read, in JPG or PNG.',
        },
      },
      {
        type: 'table',
        title: { fr: 'Documents à fournir selon votre profil', en: 'Documents to provide for each profile' },
        rows: [
          [
            { fr: 'Document', en: 'Document' },
            { fr: 'Personne physique', en: 'Individual' },
            { fr: 'Personne morale', en: 'Legal entity' },
            { fr: 'Caractère', en: 'Requirement' },
          ],
          [
            { fr: "Pièce d'identité en cours de validité (CNI ou passeport)", en: 'Valid identity document (national ID card or passport)' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Oui, celle du dirigeant', en: "Yes, the manager's" },
            { fr: 'Obligatoire', en: 'Mandatory' },
          ],
          [
            { fr: "Plan de localisation signé sur l'honneur", en: 'Location map, signed as a declaration on honour' },
            { fr: 'Oui, sauf profil sans établissement', en: 'Yes, except the profile without premises' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Obligatoire', en: 'Mandatory' },
          ],
          [
            { fr: "Statuts de l'entreprise", en: 'Articles of association' },
            { fr: 'Non', en: 'No' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Obligatoire', en: 'Mandatory' },
          ],
          [
            { fr: 'Extrait RCCM', en: 'RCCM extract' },
            { fr: 'Non', en: 'No' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Obligatoire', en: 'Mandatory' },
          ],
          [
            { fr: 'Procès-verbal de nomination du gérant', en: 'Minutes appointing the manager' },
            { fr: 'Non', en: 'No' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Obligatoire en pratique', en: 'Mandatory in practice' },
          ],
          [
            { fr: 'Identité des principaux associés ou actionnaires', en: 'Identity of the main partners or shareholders' },
            { fr: 'Non', en: 'No' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Obligatoire', en: 'Mandatory' },
          ],
          [
            { fr: 'Bulletin de paie', en: 'Payslip' },
            { fr: 'Oui, si salarié', en: 'Yes, if employed' },
            { fr: 'Non', en: 'No' },
            { fr: 'Conditionnel', en: 'Conditional' },
          ],
          [
            { fr: "Acte d'intégration", en: "Integration deed (“acte d'intégration”)" },
            { fr: 'Oui, si agent public', en: 'Yes, if a civil servant' },
            { fr: 'Non', en: 'No' },
            { fr: 'Conditionnel', en: 'Conditional' },
          ],
          [
            { fr: "Facture ENEO ou CAMWATER (références d'abonnement)", en: 'ENEO or CAMWATER bill (subscription references)' },
            { fr: 'Si disponible', en: 'If available' },
            { fr: 'Si disponible', en: 'If available' },
            { fr: 'Conditionnel', en: 'Conditional' },
          ],
          [
            { fr: 'Ancien NIU', en: 'Former NIU' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Oui', en: 'Yes' },
            { fr: 'Obligatoire en ré-immatriculation', en: 'Mandatory for re-registration' },
          ],
        ],
      },
      { type: 'paragraph', text: { fr: "Ce qu'il faut retenir de ce tableau :", en: 'Key points from this table:' } },
      {
        type: 'list',
        items: [
          {
            fr: "**Pour tous** : la pièce d'identité est obligatoire, ainsi que le plan de localisation, signé sur l'honneur et décrivant le lieu d'activité.",
            en: '**For everyone**: the identity document is mandatory, as is the location map, signed as a declaration on honour and describing where the activity takes place.',
          },
          {
            fr: "**Sans établissement** : le profil « Personne Physique sans établissement » dispense du plan de localisation d'activité.",
            en: '**Without premises**: the “Personne Physique sans établissement” profile exempts you from the business location map.',
          },
          {
            fr: "**Selon votre situation** : le bulletin de paie si vous êtes salarié, l'acte d'intégration si vous êtes agent public, les références d'abonnement à l'eau ou à l'électricité si vous les avez.",
            en: '**Depending on your situation**: a payslip if you are an employee, the integration deed if you are a civil servant, your water or electricity subscription references if you have them.',
          },
          {
            fr: '**Ré-immatriculation** : gardez votre ancien NIU à portée de main, il conditionne le rattachement de votre dossier.',
            en: '**Re-registration**: keep your former NIU at hand, because linking your file depends on it.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: "Pour une société, les statuts et l'extrait RCCM sont exigés : une société en cours de constitution doit donc disposer de ces documents avant de déposer sa demande sur ATOM.",
          en: 'For a company, the articles of association and the RCCM extract are required: a company being formed must therefore have these documents before it applies on ATOM.',
        },
      },

      {
        type: 'heading',
        title: {
          fr: "Combien coûte l'immatriculation ATOM et comment payer ?",
          en: 'How much does ATOM registration cost and how do you pay?',
        },
      },
      {
        type: 'list',
        items: [
          { fr: '**Création du compte et dépôt du dossier** : gratuits.', en: '**Account creation and application**: free.' },
          {
            fr: "**Redevance : 1 000 FCFA.** Elle figure sur l'avis d'immatriculation généré après le dépôt de la demande.",
            en: '**Fee: 1,000 FCFA.** It appears on the registration notice generated after the application is submitted.',
          },
          {
            fr: '**Attestation : disponible après paiement.** Le règlement de la redevance conditionne son téléchargement.',
            en: '**Certificate: available after payment.** You can download it only once the fee is paid.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: 'La redevance se règle par Mobile Money, MTN MoMo étant le moyen le plus cité par les usagers. La DGI ne publie pas de liste officielle des moyens de paiement acceptés.',
          en: 'The fee is paid by Mobile Money, MTN MoMo being the method users mention most. The DGI does not publish an official list of accepted payment methods.',
        },
      },

      {
        type: 'heading',
        title: {
          fr: "Télécharger l'attestation d'immatriculation et retrouver son NIU",
          en: 'Downloading the registration certificate and finding your NIU',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: "L'attestation s'obtient en cliquant sur le lien situé au niveau du NIU, dans la barre de navigation du tableau de bord. Elle mentionne votre NIU, votre centre des impôts de rattachement (CDI), la région, le département, la ville et l'activité déclarée. Vérifiez ces mentions avant de la transmettre à un tiers.",
          en: "You get the certificate by clicking the link next to the NIU, in the dashboard's navigation bar. It shows your NIU, the tax office you report to (CDI), the region, the division, the town and the declared activity. Check these details before you send it to anyone.",
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Vous venez de payer et l'attestation reste inaccessible ? Le rapprochement entre l'opérateur Mobile Money et la DGI n'est pas instantané. Vérifiez la référence de votre paiement et ne payez pas une seconde fois.",
          en: 'You have just paid and the certificate is still unavailable? The matching between the Mobile Money operator and the DGI is not instant. Check your payment reference and do not pay a second time.',
        },
      },

      {
        type: 'heading',
        title: {
          fr: 'Déjà immatriculé sur Harmony : la ré-immatriculation avant le 31 décembre 2026',
          en: 'Already registered on Harmony: re-registering before 31 December 2026',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Bonne nouvelle : vous ne changez pas de numéro. Il s'agit de rattacher votre NIU existant à un compte ATOM.",
          en: 'Good news: your number does not change. You simply link your existing NIU to an ATOM account.',
        },
      },
      {
        type: 'steps',
        items: [
          {
            fr: '**Créez et activez votre compte ATOM**, comme pour une première immatriculation (étapes 1 à 3).',
            en: '**Create and activate your ATOM account**, as for a first registration (steps 1 to 3).',
          },
          {
            fr: "**Choisissez « Request unmatched NIU »** plutôt qu'une nouvelle demande.",
            en: '**Choose “Request unmatched NIU”** rather than a new request.',
          },
          {
            fr: '**Saisissez votre ancien NIU** dans le champ prévu, parfois intitulé « TIN » (son équivalent anglais) : en majuscules, sans espace ni tiret.',
            en: '**Enter your former NIU** in the field provided, sometimes labelled “TIN” (its English equivalent): in capital letters, without spaces or hyphens.',
          },
          {
            fr: '**Vérifiez et complétez vos informations**, puis ajoutez vos pièces si elles sont demandées.',
            en: '**Check and complete your information**, then add your documents if they are requested.',
          },
          {
            fr: '**Validez et téléchargez votre attestation** depuis votre espace.',
            en: '**Confirm and download your certificate** from your account.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: 'Le rattachement ne fonctionne pas ? Rendez-vous à votre centre des impôts de rattachement avec votre ancien NIU, ou faites-vous accompagner.',
          en: 'Linking does not work? Go to the tax office you report to with your former NIU, or get assistance.',
        },
      },

      // Section "Se connecter à ATOM": SEO brief "Page ATOM DGI – optimisation SEO et contenu
      // à ajouter" (Chimène, 2026-12-18), French word for word. English text: our translation.
      // The screen labels ("Username", "Sign In"...) are the ones the brief gives; its
      // checklist asks to check "Username" on a real ATOM account.
      {
        type: 'heading',
        title: { fr: 'Se connecter à ATOM', en: 'Logging in to ATOM' },
      },
      {
        type: 'paragraph',
        text: {
          fr: 'Une fois votre compte activé, vous vous reconnectez à ATOM pour suivre votre demande, télécharger votre attestation ou mettre à jour vos informations. Votre NIU vous servira ensuite pour toutes vos déclarations : vous pouvez déjà estimer la [TVA à reverser chaque mois](/simulateurs/tva) ou le [coût d’un salarié](/simulateurs/salaire).',
          en: 'Once your account is activated, you log back in to ATOM to follow your request, download your certificate or update your details. You will then use your NIU for all your tax returns: you can already estimate the [VAT to pay each month](/simulateurs/tva) or the [cost of an employee](/simulateurs/salaire).',
        },
      },
      {
        type: 'steps',
        items: [
          {
            fr: '**Ouvrir la page de connexion** : sur www.impots.cm, cliquez sur « e-Registration », ou saisissez directement immatriculation.dgi.cm dans votre navigateur. La page « Immatriculation Cameroon » s’affiche.',
            en: '**Open the login page**: on www.impots.cm, click “e-Registration”, or type immatriculation.dgi.cm directly in your browser. The “Immatriculation Cameroon” page opens.',
          },
          {
            fr: '**Saisir vos identifiants** : dans le champ « Username », indiquez l’adresse e-mail utilisée pour créer votre compte ; dans « Password », votre mot de passe ATOM.',
            en: '**Enter your credentials**: in the “Username” field, enter the e-mail address you used to create your account; in “Password”, your ATOM password.',
          },
          {
            fr: '**Cliquer sur « Sign In »** : votre tableau de bord s’ouvre, avec votre NIU, vos demandes en cours et le lien vers votre attestation.',
            en: '**Click “Sign In”**: your dashboard opens, with your NIU, your pending requests and the link to your certificate.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: '**Mot de passe oublié ?** Cliquez sur « Forgot password », sous le bouton de connexion, puis suivez le lien de réinitialisation que vous recevez.',
          en: '**Forgot your password?** Click “Forgot password”, below the sign-in button, then follow the reset link you receive.',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: '**Pas encore de compte ?** Cliquez sur « Register » et suivez les étapes 2 et 3 de l’immatriculation décrites plus haut.',
          en: '**No account yet?** Click “Register” and follow steps 2 and 3 of the registration described above.',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: '**Vos identifiants Harmony ne fonctionnent pas ?** C’est normal : ATOM et Harmony ne partagent pas les comptes. Créez un nouveau compte, puis rattachez votre ancien NIU avec « Request unmatched NIU ».',
          en: '**Your Harmony credentials do not work?** This is normal: ATOM and Harmony do not share accounts. Create a new account, then link your former NIU with “Request unmatched NIU”.',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: 'L’adresse atom.dgi.cm affiche, elle, un formulaire intitulé « Connexion ». Si vos identifiants n’y sont pas acceptés, passez par immatriculation.dgi.cm : c’est cette page qui propose les liens « Register » et « Forgot password ».',
          en: 'The address atom.dgi.cm shows a different form, titled “Connexion” (login). If your credentials are not accepted there, go through immatriculation.dgi.cm: that page offers the “Register” and “Forgot password” links.',
        },
      },

      {
        type: 'heading',
        title: { fr: 'Les blocages fréquents sur ATOM et comment les résoudre', en: 'Common issues on ATOM and how to fix them' },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Un souci sur la plateforme ? Vous n'êtes pas seul. Voici les difficultés les plus courantes et leurs solutions :",
          en: 'A problem with the platform? You are not alone. Here are the most common difficulties and how to solve them:',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: "**L'e-mail d'activation n'arrive pas.** Vérifiez vos courriers indésirables, puis redemandez l'envoi. Certaines adresses professionnelles mal configurées bloquent ces messages.",
            en: '**The activation e-mail does not arrive.** Check your spam folder, then ask for it to be sent again. Some badly configured business addresses block these messages.',
          },
          {
            fr: "**Le menu « Commune » reste vide.** C'est un défaut de la plateforme, alors que le champ est obligatoire. Changez de navigateur ou réessayez en dehors des heures d'affluence.",
            en: '**The “Commune” (municipality) menu stays empty.** This is a fault in the platform, even though the field is mandatory. Switch browsers or try again outside peak hours.',
          },
          {
            fr: "**L'attestation est introuvable ou le paiement n'apparaît pas.** Voir plus haut la partie sur l'attestation : passez par le lien au niveau du NIU, et ne payez pas une seconde fois.",
            en: '**The certificate cannot be found or the payment does not show.** See the section on the certificate above: use the link next to the NIU, and do not pay a second time.',
          },
          {
            fr: "**Votre ancien NIU n'est pas reconnu.** Vérifiez-le sur un document fiscal récent, puis contactez votre centre des impôts.",
            en: '**Your former NIU is not recognised.** Check it on a recent tax document, then contact your tax office.',
          },
          {
            fr: "**Votre mot de passe Harmony est refusé.** C'est normal : ATOM et Harmony ne partagent pas les comptes. Créez un nouveau compte sur ATOM.",
            en: '**Your Harmony password is rejected.** This is normal: ATOM and Harmony do not share accounts. Create a new account on ATOM.',
          },
          {
            fr: "**L'e-mail ou le SMS de réinitialisation ne part pas.** Cela arrive surtout pendant les périodes de maintenance. Réessayez plus tard ou adressez-vous à votre centre des impôts.",
            en: '**The reset e-mail or text message is not sent.** This happens mostly during maintenance periods. Try again later or contact your tax office.',
          },
          {
            fr: '**Aucune confirmation après « Request unmatched NIU ».** Le rattachement ne délivre pas de document de confirmation : conservez la référence de votre demande.',
            en: '**No confirmation after “Request unmatched NIU”.** Linking does not issue a confirmation document: keep the reference of your request.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: "Pour l'assistance officielle, appelez le numéro vert de la DGI, le **8200**, avec sous la main votre NIU, le numéro d'avis, ainsi que la référence, la date et le montant de votre transaction Mobile Money.",
          en: 'For official support, call the DGI toll-free number, **8200**, with your NIU, the notice number, and the reference, date and amount of your Mobile Money transaction at hand.',
        },
      },

      {
        type: 'heading',
        title: { fr: 'Faites immatriculer votre entreprise par nos juristes', en: 'Have our lawyers register your business' },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Pas le temps, ou bloqué sur la plateforme ? Nos juristes s'occupent de votre immatriculation ou de votre ré-immatriculation et vous renvoient votre attestation.",
          en: 'No time, or stuck on the platform? Our lawyers handle your registration or re-registration and send you your certificate.',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: '**Compte** : création et activation de votre compte ATOM à votre place.',
            en: '**Account**: we create and activate your ATOM account for you.',
          },
          {
            fr: '**Rattachement** : reprise de votre ancien NIU et suivi de la demande.',
            en: '**Linking**: we take over your former NIU and follow up the request.',
          },
          {
            fr: '**Attestation** : téléchargement et remise du document, après vérification des mentions.',
            en: '**Certificate**: we download it and hand it over to you, after checking its details.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: "La prise en charge complète est réalisée en 72 h ouvrées après réception du dossier complet. [Nos tarifs](/tarifs) sont communiqués à l'avance, avec un devis sous 48 heures.",
          en: 'The full service is completed within 72 business hours of receiving the complete file. [Our fees](/tarifs) are given in advance, with a quote within 48 hours.',
        },
      },
      {
        type: 'paragraph',
        text: {
          fr: "Le cabinet réunit des juristes et des experts-comptables locaux. Après l'immatriculation, son service de [secrétariat juridique](/secretariat-juridique) prend aussi en charge vos déclarations périodiques.",
          en: 'The firm brings together local lawyers and chartered accountants. After registration, its [corporate secretarial service](/secretariat-juridique) can also handle your periodic returns.',
        },
      },
      {
        type: 'buttons',
        buttons: [
          {
            text: { fr: 'Demander un devis', en: 'Request a quote' },
            href: '/devis?service=immatriculation-atom',
          },
          {
            text: { fr: 'Me faire accompagner sur WhatsApp', en: 'Get help on WhatsApp' },
            href: 'https://wa.me/237659810228',
          },
        ],
      },
    ],
    faq: {
      title: {
        fr: "FAQ sur ATOM et l'immatriculation fiscale au Cameroun",
        en: 'FAQ on ATOM and tax registration in Cameroon',
      },
      items: atomFaq,
    },
    contentAfterFaq: [
      { type: 'heading', title: { fr: 'Sources', en: 'Sources' } },
      {
        type: 'list',
        items: [
          {
            fr: "[Fiche officielle DGI « L'immatriculation fiscale : une obligation pour tous ! »](https://www.impots.cm/sites/default/files/documents/FT%20immatriculation%20ok.pdf)",
            en: "[Official DGI factsheet “L'immatriculation fiscale : une obligation pour tous !” (in French)](https://www.impots.cm/sites/default/files/documents/FT%20immatriculation%20ok.pdf)",
          },
          {
            fr: 'Guide DGI « TAS-Immatriculation (ATOM DGI) en ligne », rubrique [Documents de impots.cm](https://impots.cm/documents/)',
            en: 'DGI guide “TAS-Immatriculation (ATOM DGI) en ligne”, in the [Documents section of impots.cm](https://impots.cm/documents/)',
          },
          {
            fr: "Plateforme d'immatriculation : [atom.dgi.cm](https://atom.dgi.cm/) et portail [impots.cm](https://www.impots.cm/fr/acceuil)",
            en: 'Registration platform: [atom.dgi.cm](https://atom.dgi.cm/) and the [impots.cm](https://www.impots.cm/fr/acceuil) portal',
          },
        ],
      },
    ],
    resources: [
      {
        title: {
          fr: 'Version PDF (Français)',
          en: 'PDF Version (French)',
        },
        url: `${WC_SITE_URL}/wp-content/uploads/GUIDE-IMMATRICULATION-AVEC-ATOM-DGI.pdf`,
        type: 'pdf',
        language: 'FR',
      },
      {
        title: {
          fr: 'Version PPT (Français)',
          en: 'PPT Version (French)',
        },
        url: `${WC_SITE_URL}/wp-content/uploads/Immatriculation-avec-ATOM-1.pptx`,
        type: 'ppt',
        language: 'FR',
      },
      {
        title: {
          fr: 'English Version (PDF)',
          en: 'English Version (PDF)',
        },
        url: `${WC_SITE_URL}/wp-content/uploads/REGISTER-WITH-ATOM-AT-DGT_USERs-GUIDE.pdf`,
        type: 'pdf',
        language: 'EN',
      },
    ],
    image: `${WC_SITE_URL}/wp-content/uploads/2024/10/Guide-Atom1.png`,
    imageAlt: {
      fr: 'Capture interface ATOM - Système DGI Cameroun',
      en: 'ATOM interface screenshot - Cameroon DGI System',
    },
    ctaTitle: {
      fr: 'Besoin d\'aide pour naviguer ATOM ?',
      en: 'Need help navigating ATOM?',
    },
    ctaDescription: {
      fr: 'Nos experts peuvent vous assister dans vos démarches fiscales.',
      en: 'Our experts can assist you with your tax procedures.',
    },
    ctaButtonText: {
      fr: 'Demander assistance personnalisée',
      en: 'Request personalized assistance',
    },
    ctaButtonHref: '/contact#formulaire',
  },
  {
    slug: 'tutoriel-consultation',
    title: {
      fr: 'Comment Réserver une Consultation ?',
      en: 'How to Book a Consultation?',
    },
    shortTitle: {
      fr: 'Tutoriel RDV',
      en: 'Booking Tutorial',
    },
    description: {
      fr: 'Tutoriel simple pour prendre RDV avec un expert RODEC Conseils.',
      en: 'Simple tutorial to book an appointment with a RODEC Conseils expert.',
    },
    icon: 'calendar',
    heroIntro: {
      fr: 'Tutoriel simple pour prendre rendez-vous avec un expert RODEC Conseils en quelques clics.',
      en: 'Simple tutorial to book an appointment with a RODEC Conseils expert in just a few clicks.',
    },
    content: [
      {
        type: 'heading',
        title: {
          fr: 'Suivez ces étapes rapides',
          en: 'Follow these quick steps',
        },
      },
      {
        type: 'list',
        items: [
          {
            fr: 'Rendez-vous sur la page de prise de rendez-vous',
            en: 'Go to the appointment booking page',
          },
          {
            fr: 'Choisissez le type de consultation (création, modification, question générale…)',
            en: 'Choose the consultation type (creation, modification, general question...)',
          },
          {
            fr: 'Sélectionnez la date et l\'heure qui vous conviennent',
            en: 'Select the date and time that suit you',
          },
          {
            fr: 'Remplissez vos informations de contact',
            en: 'Fill in your contact information',
          },
          {
            fr: 'Confirmez votre rendez-vous – vous recevrez un rappel par email',
            en: 'Confirm your appointment – you will receive a reminder by email',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          fr: 'La consultation initiale vous permet de discuter de votre projet avec un expert, d\'obtenir des conseils personnalisés et de comprendre les prochaines étapes pour votre entreprise.',
          en: 'The initial consultation allows you to discuss your project with an expert, get personalized advice, and understand the next steps for your business.',
        },
      },
    ],
    resources: [
      {
        title: {
          fr: 'Voir le tutoriel vidéo',
          en: 'Watch the video tutorial',
        },
        url: `${WC_SITE_URL}/wp-content/uploads/Demo-Legal-Cameroun1.mp4`,
        type: 'video',
      },
    ],
    ctaTitle: {
      fr: 'Prêt à réserver ?',
      en: 'Ready to book?',
    },
    ctaDescription: {
      fr: 'Prenez rendez-vous avec un expert dès maintenant.',
      en: 'Book an appointment with an expert now.',
    },
    ctaButtonText: {
      fr: 'Réservez maintenant',
      en: 'Book now',
    },
    ctaButtonHref: '/prendre-un-rendez-vous',
  },
];

// Helper function to get a fiche by slug
export function getFicheBySlug(slug: string): FichePratique | undefined {
  return fichesPratiques.find((fiche) => fiche.slug === slug);
}
