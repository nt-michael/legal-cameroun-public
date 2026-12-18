import type { FAQItem } from '@/lib/creation-data';

// FAQ of the page /fiches-pratiques/immatriculation-avec-atom.
// French text: taken word for word from the Word document "ATOM DGI réussir votre
// ré-immatriculation avant 2027" (December 2026). English text: a translation of the French,
// not reviewed by a lawyer.
// Writing rules of an answer (lib/faq-answer.ts): one line = one paragraph, a line starting
// with "- " = one bullet, **text** = bold, [text](address) = a link.
export const atomFaq: FAQItem[] = [
  {
    question: {
      fr: "L'immatriculation sur ATOM est-elle payante ?",
      en: "Is registration on ATOM free?",
    },
    answer: {
      fr: "La création du compte et le dépôt du dossier sont gratuits. Seule une redevance de 1 000 FCFA est demandée, après la génération de l'avis d'immatriculation, pour débloquer l'attestation.",
      en: "Creating the account and submitting the application are free. Only a fee of 1,000 FCFA is charged, after the registration notice is generated, to unlock the certificate.",
    },
  },
  {
    question: {
      fr: "Peut-on s'immatriculer sans établissement ?",
      en: "Can I register without business premises?",
    },
    answer: {
      fr: "Oui. Le profil « Personne Physique sans établissement » existe et dispense du plan de localisation d'activité.",
      en: "Yes. The “Personne Physique sans établissement” profile (individual without premises) exists and exempts you from the business location map.",
    },
  },
  {
    question: {
      fr: "Mon NIU obtenu sur Harmony reste-t-il valable ?",
      en: "Is the NIU I obtained on Harmony still valid?",
    },
    answer: {
      fr: "Oui, et il ne change pas, à condition de le rattacher à un compte ATOM avant le 31 décembre 2026, via « Request unmatched NIU » ou auprès de votre centre des impôts de rattachement.",
      en: "Yes, and it does not change, provided you link it to an ATOM account before 31 December 2026, through “Request unmatched NIU” or at the tax office you report to.",
    },
  },
  {
    question: {
      fr: "Que se passe-t-il si je ne me ré-immatricule pas avant le 31 décembre 2026 ?",
      en: "What happens if I do not re-register before 31 December 2026?",
    },
    answer: {
      fr: "Votre immatriculation Harmony ne sera plus reconnue. Or le NIU vous est demandé par votre banque, vos clients et l'administration. Si vous êtes en retard, ne restez pas seul : [contactez-nous](/contact), nous vous aidons à régulariser.",
      en: "Your Harmony registration will no longer be recognised. Yet your bank, your clients and the authorities all ask for your NIU. If you are late, do not stay on your own: [contact us](/contact) and we will help you put things right.",
    },
  },
  {
    question: {
      fr: "Une entreprise peut-elle confier la démarche à un tiers ?",
      en: "Can a company hand the procedure over to a third party?",
    },
    answer: {
      fr: "Oui. Un juriste ou un comptable peut s'en charger à partir de vos documents. C'est précisément ce que nous proposons, en 72 h ouvrées.",
      en: "Yes. A lawyer or an accountant can handle it using your documents. This is exactly what we offer, within 72 business hours.",
    },
  },
  // Questions 6 to 8: SEO brief "Page ATOM DGI – optimisation SEO et contenu à ajouter"
  // (Chimène, 2026-12-18), French word for word as in its JSON-LD. English: our translation.
  {
    question: {
      fr: "Comment se connecter à ATOM DGI ?",
      en: "How do I log in to ATOM DGI?",
    },
    answer: {
      fr: "Rendez-vous sur immatriculation.dgi.cm, ou cliquez sur « e-Registration » depuis impots.cm. Saisissez l'adresse e-mail de votre compte dans « Username » et votre mot de passe dans « Password », puis cliquez sur « Sign In ». En cas d'oubli, utilisez le lien « Forgot password ».",
      en: "Go to immatriculation.dgi.cm, or click “e-Registration” on impots.cm. Enter your account's e-mail address in “Username” and your password in “Password”, then click “Sign In”. If you have forgotten your password, use the “Forgot password” link.",
    },
  },
  {
    question: {
      fr: "Comment obtenir son NIU en ligne au Cameroun ?",
      en: "How do I get my NIU online in Cameroon?",
    },
    answer: {
      fr: "Créez un compte sur ATOM, choisissez « New NIU request », remplissez le formulaire d'identification et téléversez vos pièces. Le NIU est créé dès l'envoi de la demande ; l'attestation se télécharge après le paiement de la redevance de 1 000 FCFA.",
      en: "Create an account on ATOM, choose “New NIU request”, fill in the identification form and upload your documents. The NIU is created as soon as the request is sent; the certificate can be downloaded once the 1,000 FCFA fee is paid.",
    },
  },
  {
    question: {
      fr: "Quelle est la différence entre ATOM et Harmony ?",
      en: "What is the difference between ATOM and Harmony?",
    },
    answer: {
      fr: "Harmony était l'ancienne plateforme d'immatriculation de la DGI. Depuis le 1er juillet 2026, les nouvelles immatriculations se font uniquement sur ATOM, et les contribuables déjà inscrits sur Harmony doivent rattacher leur NIU à un compte ATOM avant le 31 décembre 2026. Les identifiants Harmony ne fonctionnent pas sur ATOM.",
      en: "Harmony was the DGI's former registration platform. Since 1 July 2026, new registrations are made only on ATOM, and taxpayers already registered on Harmony must link their NIU to an ATOM account before 31 December 2026. Harmony credentials do not work on ATOM.",
    },
  },
];
