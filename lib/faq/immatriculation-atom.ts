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
      fr: "Votre immatriculation Harmony ne sera plus reconnue. Or le NIU vous est demandé par votre banque, vos clients et l'administration. Si vous êtes en retard, ne restez pas seul : contactez-nous, nous vous aidons à régulariser.",
      en: "Your Harmony registration will no longer be recognised. Yet your bank, your clients and the authorities all ask for your NIU. If you are late, do not stay on your own: contact us and we will help you put things right.",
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
];
