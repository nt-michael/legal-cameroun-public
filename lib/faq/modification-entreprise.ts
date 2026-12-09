import type { FAQItem } from '@/lib/creation-data';

// FAQ of the page /modification-entreprise.
// French text: validated by the firm's lawyers on 2026-12-08 (Jira KAN-16). Change it only with
// their agreement. English text: a translation of the French, not reviewed by a lawyer.
// Writing rules of an answer (lib/faq-answer.ts): one line = one paragraph, a line starting
// with "- " = one bullet, **text** = bold, [text](address) = a link.
export const modificationEntrepriseFaq: FAQItem[] = [
  {
    question: {
      fr: "Quelles modifications d'entreprise Legal Cameroun prend-il en charge ?",
      en: "Which company amendments does Legal Cameroun handle?",
    },
    answer: {
      fr: `
        Legal Cameroun prend en charge six formalités de modification d'entreprise :
        - le changement de dénomination ;
        - la modification de l'objet social ;
        - le transfert du siège social ;
        - le changement de dirigeants ;
        - l'augmentation et la réduction du capital ;
        - le changement de forme juridique de la société.
        Chaque opération suppose une décision de l'organe compétent, le cas échéant des statuts mis à jour, une annonce légale et un dépôt au greffe.
        Nous pouvons regrouper plusieurs modifications au sein d'une même assemblée générale et d'un même dépôt. Nous vérifions votre dossier et vous répondons sous 48h.
      `,
      en: `
        Legal Cameroun handles six company amendment formalities:
        - change of company name;
        - amendment of the corporate purpose;
        - transfer of the registered office;
        - change of directors;
        - increase and reduction of share capital;
        - change of the company's legal form.
        Each operation requires a decision of the competent body, updated articles of association where applicable, a legal notice and a filing with the court registry.
        We can combine several amendments in a single general meeting and a single filing. We review your file and reply within 48 hours.
      `,
    },
  },
  {
    question: {
      fr: "Comment faire une modification d'entreprise au registre du commerce ?",
      en: "How do I register a company amendment with the trade register?",
    },
    answer: {
      fr: "Une modification d'entreprise au registre du commerce se fait par une inscription modificative déposée au greffe du tribunal compétent, dans les 30 jours suivant le changement, comme le prévoit l'article 52 de l'AUDCG. Le greffe enregistre la nouvelle mention sur l'inscription RCCM existante ; le numéro RCCM reste le même, sauf en cas de transfert du siège hors du ressort du tribunal (radiation puis nouvelle immatriculation). Le dépôt au greffe prend 24 à 48 heures. Nous prenons en charge l'intégralité du dossier.",
      en: "A company amendment is registered with the trade register through an amending entry filed with the registry of the competent court, within 30 days of the change, as provided by Article 52 of the AUDCG. The registry records the new information on the existing RCCM entry; the RCCM number stays the same, except when the registered office moves outside the court's jurisdiction (deregistration followed by a new registration). Filing with the registry takes 24 to 48 hours. We handle the entire file.",
    },
  },
  {
    question: {
      fr: "Comment modifier le nom de l'entreprise ?",
      en: "How do I change the company's name?",
    },
    answer: {
      fr: "Modifier le nom de l'entreprise revient à changer sa dénomination sociale : **les associés, réunis selon les règles prévues par les statuts, ou l'associé unique décident du nouveau nom ; les statuts sont ensuite mis à jour et une annonce légale est publiée**. Pour une entreprise individuelle, la modification passe par une inscription au RCCM. Nous rédigeons le procès-verbal et suivons le dépôt au greffe. Nous vérifions votre dossier et vous répondons sous 48h.",
      en: "Changing the company's name means changing its registered company name: **the partners, meeting under the rules set out in the articles of association, or the sole partner decide on the new name; the articles are then updated and a legal notice is published**. For a sole proprietorship, the change is made through an entry in the RCCM. We draft the minutes and follow up the filing with the court registry. We review your file and reply within 48 hours.",
    },
  },
  {
    question: {
      fr: "Qui peut modifier les statuts d'une entreprise au Cameroun ?",
      en: "Who can amend a company's articles of association in Cameroon?",
    },
    answer: {
      fr: "Les statuts d'une entreprise au Cameroun sont modifiés par l'organe compétent : les associés statuant à la majorité extraordinaire (au moins les trois quarts du capital dans une SARL, art. 358 AUSCGIE ; assemblée générale extraordinaire dans une SA), ou l'associé unique pour une société unipersonnelle. Dans une SAS, la décision est prise dans les conditions fixées par les statuts. **En principe, le dirigeant prépare et exécute la décision sans se substituer aux associés. Par exception, dans une SA, le conseil d'administration peut transférer le siège à l'intérieur du même État partie, sous réserve de ratification par la prochaine assemblée générale ordinaire (art. 451 AUSCGIE)**. La décision est constatée dans un procès-verbal, puis publiée et déposée au greffe. Nous rédigeons le procès-verbal et vous répondons sous 48h.",
      en: "A company's articles of association in Cameroon are amended by the competent body: the partners deciding by extraordinary majority (at least three quarters of the share capital in an SARL, Art. 358 AUSCGIE; extraordinary general meeting in an SA), or the sole partner in a single-member company. In an SAS, the decision is taken under the conditions set by the articles. **As a rule, the director prepares and carries out the decision without taking the partners' place. By way of exception, in an SA, the board of directors may transfer the registered office within the same State Party, subject to ratification by the next ordinary general meeting (Art. 451 AUSCGIE)**. The decision is recorded in minutes, then published and filed with the court registry. We draft the minutes and reply within 48 hours.",
    },
  },
  {
    question: {
      fr: "Comment modifier la forme juridique d'une entreprise ?",
      en: "How do I change a company's legal form?",
    },
    answer: {
      fr: "Modifier la forme juridique d'une entreprise, c'est réaliser une transformation décidée par les associés aux conditions requises pour modifier les statuts. L'unanimité est exigée pour une transformation en SAS ou en SNC (art. 853-6 et 359 AUSCGIE). Une SARL doit en outre avoir des capitaux propres au moins égaux à son capital social, certifiés par un commissaire aux comptes (art. 374 et 375). **L'article 181 de l'AUSCGIE précise que la transformation régulière ne crée pas une personne morale nouvelle** : la société conserve son RCCM et son NIU. Les statuts sont entièrement réécrits, une annonce légale est publiée et le dossier est déposé au greffe. Nos forfaits démarrent à 200 000 FCFA HT.",
      en: "Changing a company's legal form means carrying out a conversion decided by the partners under the conditions required to amend the articles of association. Unanimity is required for a conversion into an SAS or an SNC (Art. 853-6 and 359 AUSCGIE). An SARL must also have equity at least equal to its share capital, certified by a statutory auditor (Art. 374 and 375). **Article 181 of the AUSCGIE states that a properly conducted conversion does not create a new legal entity**: the company keeps its RCCM and its NIU. The articles are entirely rewritten, a legal notice is published and the file is lodged with the court registry. Our packages start at 200,000 FCFA excl. tax.",
    },
  },
  {
    question: {
      fr: "Comment faire la mise à jour des statuts de l'entreprise ?",
      en: "How do I update the company's articles of association?",
    },
    answer: {
      fr: `
        La mise à jour des statuts de l'entreprise consiste **à modifier les statuts afin qu'ils reflètent la nouvelle décision adoptée par l'organe compétent, à les faire signer par cet organe, puis à publier une annonce légale et enfin à déposer le dossier au greffe**.
        L'inscription au RCCM est actualisée dans les 30 jours suivant la modification, conformément à l'article 52 de l'AUDCG.
      `,
      en: `
        Updating the company's articles of association consists in **amending the articles so that they reflect the new decision adopted by the competent body, having them signed by that body, then publishing a legal notice and finally lodging the file with the court registry**.
        The RCCM entry is updated within 30 days of the amendment, in accordance with Article 52 of the AUDCG.
      `,
    },
  },
  {
    question: {
      fr: "Quels documents dois-je fournir pour démarrer une modification d'entreprise au Cameroun ?",
      en: "Which documents must I provide to start a company amendment in Cameroon?",
    },
    answer: {
      fr: `
        Les documents à transmettre dépendent de la nature de la modification envisagée.
        Pour un transfert de siège, par exemple, nous aurons besoin **des statuts actuellement en vigueur, de l'extrait RCCM et du justificatif du nouveau siège social.**
        Selon l'opération, nous demandons les pièces du nouveau dirigeant ou les justificatifs de l'augmentation de capital. Nous rédigeons ensuite le procès-verbal, les statuts mis à jour et l'annonce légale. Un rapport de commissaire est demandé selon le cas, notamment pour une transformation en société par actions. Nous vérifions la liste exacte selon votre opération et vous répondons sous 48h.
      `,
      en: `
        The documents to send depend on the nature of the planned amendment.
        For a registered office transfer, for example, we will need **the articles of association currently in force, the RCCM extract and proof of the new registered office.**
        Depending on the operation, we ask for the new director's documents or the supporting documents for the capital increase. We then draft the minutes, the updated articles and the legal notice. An auditor's report is required in some cases, in particular for a conversion into a joint-stock company. We check the exact list for your operation and reply within 48 hours.
      `,
    },
  },
  {
    question: {
      fr: "Combien coûte la modification d'une entreprise au Cameroun ?",
      en: "How much does a company amendment cost in Cameroon?",
    },
    answer: {
      fr: "Une modification d'entreprise au Cameroun coûte à partir de 150 000 FCFA HT avec le forfait Starter, 250 000 FCFA HT avec le forfait Standard et 350 000 FCFA HT avec le forfait Premium, auxquels s'ajoutent les frais administratifs.",
      en: "A company amendment in Cameroon costs from 150,000 FCFA excl. tax with the Starter package, 250,000 FCFA excl. tax with the Standard package and 350,000 FCFA excl. tax with the Premium package, plus administrative fees.",
    },
  },
  {
    question: {
      fr: "Quel est le délai pour modifier les statuts d'une entreprise ?",
      en: "How long does it take to amend a company's articles of association?",
    },
    answer: {
      fr: "Le délai pour modifier les statuts d'une entreprise est de 3 à 4 semaines en traitement standard, et de 10 jours avec le forfait Premium. **Le dépôt au greffe prend 24 à 48 heures, mais l'ensemble du parcours inclut la décision**, l'annonce légale et la mise à jour du RCCM dans les 30 jours suivant la modification. Nous vous confirmons le calendrier avant de démarrer.",
      en: "Amending a company's articles of association takes 3 to 4 weeks with standard processing, and 10 days with the Premium package. **Filing with the court registry takes 24 to 48 hours, but the whole process includes the decision**, the legal notice and the RCCM update within 30 days of the amendment. We confirm the schedule with you before starting.",
    },
  },
];
