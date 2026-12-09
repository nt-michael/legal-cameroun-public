import type { FAQItem } from '@/lib/creation-data';

// FAQ of the page /modification-entreprise/sas-vers-sarl.
// French text: validated by the firm's lawyers on 2026-12-08 (Jira KAN-16). Change it only with
// their agreement. English text: a translation of the French, not reviewed by a lawyer.
// Writing rules of an answer (lib/faq-answer.ts): one line = one paragraph, a line starting
// with "- " = one bullet, **text** = bold, [text](address) = a link.
export const sasVersSarlFaq: FAQItem[] = [
  {
    question: {
      fr: "Pourquoi transformer une SAS en SARL ?",
      en: "Why convert an SAS into an SARL?",
    },
    answer: {
      fr: "Transformer une SAS en SARL permet **d'adopter un cadre plus structuré, avec une gouvernance encadrée par l'AUSCGIE et une gérance plus simple à organiser au quotidien**. La SARL convient aux sociétés qui privilégient la stabilité entre associés plutôt que la liberté statutaire de la SAS. La transformation ne crée pas de personne morale nouvelle.",
      en: "Converting an SAS into an SARL lets you **adopt a more structured framework, with governance regulated by the AUSCGIE and management that is simpler to organize day to day**. The SARL suits companies that value stability among partners over the statutory freedom of the SAS. The conversion does not create a new legal entity.",
    },
  },
  {
    question: {
      fr: "La transformation d'une SAS en SARL crée-t-elle une nouvelle personne morale ?",
      en: "Does converting an SAS into an SARL create a new legal entity?",
    },
    answer: {
      fr: "Non, la transformation d'une SAS en SARL ne crée pas de nouvelle personne morale. L'article 181 de l'AUSCGIE définit la transformation comme un simple changement de forme juridique décidé par les associés : **la société conserve son RCCM, son NIU et son patrimoine**. Les formalités de publicité et de dépôt au greffe restent celles d'une modification. Nous vous accompagnons sur ces étapes.",
      en: "No, converting an SAS into an SARL does not create a new legal entity. Article 181 of the AUSCGIE defines conversion as a simple change of legal form decided by the partners: **the company keeps its RCCM, its NIU and its assets**. The publicity and court registry filing formalities remain those of an amendment. We support you through these steps.",
    },
  },
  {
    question: {
      fr: "Quelles sont les démarches à effectuer pour enregistrer la transformation d'une SAS en SARL ?",
      en: "What steps are needed to register the conversion of an SAS into an SARL?",
    },
    answer: {
      fr: "Enregistrer la transformation d'une SAS en SARL demande quatre démarches : **la décision collective des associés, prise dans les conditions prévues par les statuts (art. 853-11 AUSCGIE), qui adopte la nouvelle forme, la rédaction des statuts de SARL, la publication d'une annonce légale et le dépôt du dossier au greffe**. La transformation est ensuite inscrite au RCCM. Aucun commissaire à la transformation n'est exigé pour le passage d'une SAS à une SARL. En revanche, la SAS doit avoir au moins deux ans d'existence et deux bilans approuvés, et la décision est prise sur le rapport d'un commissaire aux comptes attestant que l'actif net est au moins égal au capital social (art. 690 et 691, applicables via l'art. 853-3).",
      en: "Registering the conversion of an SAS into an SARL requires four steps: **the collective decision of the partners, taken under the conditions set out in the articles of association (Art. 853-11 AUSCGIE), which adopts the new form, the drafting of the SARL articles, the publication of a legal notice and the lodging of the file with the court registry**. The conversion is then entered in the RCCM. No conversion auditor is required to move from an SAS to an SARL. However, the SAS must have existed for at least two years and have two approved balance sheets, and the decision is taken on the report of a statutory auditor certifying that net assets are at least equal to the share capital (Art. 690 and 691, applicable through Art. 853-3).",
    },
  },
  {
    question: {
      fr: "Les contrats en cours de la SAS restent-ils valables après la transformation ?",
      en: "Do the SAS's current contracts remain valid after the conversion?",
    },
    answer: {
      fr: "Oui, les contrats en cours de la SAS restent valables après la transformation en SARL. **La société ne change pas de personnalité juridique : elle reste partie à tous ses contrats**. L'article 186 de l'AUSCGIE précise en outre que les droits et obligations de la société, ainsi que les sûretés, subsistent après la transformation. Les baux, emprunts et contrats de travail se poursuivent normalement. C'est la traduction même du principe du maintien des contrats en cours.",
      en: "Yes, the SAS's current contracts remain valid after the conversion into an SARL. **The company's legal personality does not change: it remains a party to all its contracts**. Article 186 of the AUSCGIE also states that the company's rights and obligations, as well as its security interests, continue after the conversion. Leases, loans and employment contracts carry on as normal. This is exactly what the principle of continuity of current contracts means.",
    },
  },
  {
    question: {
      fr: "La direction change-t-elle lors du passage en SARL ?",
      en: "Does the management change when moving to an SARL?",
    },
    answer: {
      fr: "Le passage en SARL modifie le mode de direction : **la SARL est dirigée par un ou plusieurs gérants, alors que la SAS est dirigée par un président désigné librement par les statuts**. Les associés nomment donc la gérance en même temps qu'elle décide la transformation. Le dirigeant actuel peut être nommé gérant.",
      en: "Moving to an SARL changes the way the company is managed: **an SARL is run by one or more managers, whereas an SAS is run by a president freely appointed under the articles of association**. The partners therefore appoint the management at the same time as they decide on the conversion. The current director may be appointed manager.",
    },
  },
  {
    question: {
      fr: "Faut-il un commissaire à la transformation d'une SAS en SARL ?",
      en: "Is a conversion auditor required to convert an SAS into an SARL?",
    },
    answer: {
      fr: "Aucun commissaire à la transformation n'est requis pour passer d'une SAS à une SARL. **Ce commissaire n'est exigé que lorsqu'une société sans commissaire aux comptes se transforme en société par actions** ; une SARL n'est pas une société par actions. Un rapport du commissaire aux comptes attestant que l'actif net est au moins égal au capital social reste toutefois nécessaire (art. 691 AUSCGIE, applicable via l'art. 853-3). Les statuts de SARL sont adoptés par décision collective des associés, dans les conditions prévues par les statuts.",
      en: "No conversion auditor is required to move from an SAS to an SARL. **This auditor is required only when a company without a statutory auditor converts into a joint-stock company**; an SARL is not a joint-stock company. A report from the statutory auditor certifying that net assets are at least equal to the share capital is nevertheless still necessary (Art. 691 AUSCGIE, applicable through Art. 853-3). The SARL articles are adopted by collective decision of the partners, under the conditions set out in the articles of association.",
    },
  },
  {
    question: {
      fr: "Peut-on retransformer plus tard la SARL en SAS ?",
      en: "Can the SARL be converted back into an SAS later?",
    },
    answer: {
      fr: "Oui, **une SARL issue d'une transformation peut redevenir une SAS plus tard, par une nouvelle décision prise à l'unanimité des associés (art. 853-6 AUSCGIE)**. Ce retour en société par actions exige aussi des capitaux propres au moins égaux au capital social, un rapport du commissaire aux comptes (art. 374 et 375) et, si la SARL n'a pas de commissaire aux comptes, un commissaire à la transformation (art. 187-1). Le RCCM et le NIU restent inchangés d'une transformation à l'autre. Il faut savoir que la transformation d'une société se justifie par l'intérêt des associés et par le but qu'elle poursuit.",
      en: "Yes, **an SARL resulting from a conversion can become an SAS again later, through a new decision taken unanimously by the partners (Art. 853-6 AUSCGIE)**. This return to a joint-stock company also requires equity at least equal to the share capital, a report from the statutory auditor (Art. 374 and 375) and, if the SARL has no statutory auditor, a conversion auditor (Art. 187-1). The RCCM and the NIU remain unchanged from one conversion to the next. Bear in mind that a company's conversion is justified by the partners' interest and by the purpose it pursues.",
    },
  },
  {
    question: {
      fr: "Comment lancer une demande de transformation d'entreprise ?",
      en: "How do I start a company conversion request?",
    },
    answer: {
      fr: "Pour lancer une demande de transformation d'entreprise, remplissez le [questionnaire en ligne](/devis?service=sas-sarl) ou écrivez-nous sur WhatsApp au [+237 659 810 228](https://wa.me/237659810228). **Nous vous adressons un devis sous 48h, puis un juriste vérifie vos statuts et prépare les actes**. Le forfait Standard démarre à 200 000 FCFA HT et le forfait Premium à 250 000 FCFA HT, frais administratifs en sus.",
      en: "To start a company conversion request, fill in the [online questionnaire](/devis?service=sas-sarl) or write to us on WhatsApp at [+237 659 810 228](https://wa.me/237659810228). **We send you a quote within 48 hours, then a legal expert checks your articles of association and prepares the deeds**. The Standard package starts at 200,000 FCFA excl. tax and the Premium package at 250,000 FCFA excl. tax, plus administrative fees.",
    },
  },
  {
    question: {
      fr: "Quels documents faut-il fournir pour transformer une SAS en SARL ?",
      en: "Which documents must be provided to convert an SAS into an SARL?",
    },
    answer: {
      fr: `
        Pour transformer une SAS en SARL, **nous avons besoin au minimum de :**
        - **les statuts actuels de la SAS ;**
        - **l'extrait RCCM ;**
        - **la carte de contribuable (NIU) ;**
        - **les pièces d'identité des associés et du futur gérant**.
        Nous rédigeons le procès-verbal de décision collective des associés, les statuts de SARL et l'annonce légale. Un commissaire à la transformation n'est pas nécessaire, mais il faut un rapport du commissaire aux comptes attestant que l'actif net est au moins égal au capital social (art. 691 AUSCGIE, via l'art. 853-3). Nous vous demanderons aussi les deux premiers bilans approuvés (art. 690). Nous contrôlons la liste exacte selon votre dossier.
      `,
      en: `
        To convert an SAS into an SARL, **we need at least:**
        - **the current articles of association of the SAS;**
        - **the RCCM extract;**
        - **the taxpayer card (NIU);**
        - **the identity documents of the partners and of the future manager**.
        We draft the minutes of the partners' collective decision, the SARL articles and the legal notice. A conversion auditor is not necessary, but a report from the statutory auditor certifying that net assets are at least equal to the share capital is required (Art. 691 AUSCGIE, through Art. 853-3). We will also ask you for the first two approved balance sheets (Art. 690). We check the exact list against your file.
      `,
    },
  },
];
