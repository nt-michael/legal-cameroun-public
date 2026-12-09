import type { FAQItem } from '@/lib/creation-data';

// FAQ of the page /modification-entreprise/sarl-vers-sas.
// French text: validated by the firm's lawyers on 2026-12-08 (Jira KAN-16). Change it only with
// their agreement. English text: a translation of the French, not reviewed by a lawyer.
// Writing rules of an answer (lib/faq-answer.ts): one line = one paragraph, a line starting
// with "- " = one bullet, **text** = bold, [text](address) = a link.
export const sarlVersSasFaq: FAQItem[] = [
  {
    question: {
      fr: "Pourquoi passer d'une SARL à une SAS ?",
      en: "Why move from an SARL to an SAS?",
    },
    answer: {
      fr: "On transforme une SARL en SAS surtout **pour gagner en souplesse de fonctionnement, faciliter l'entrée d'investisseurs et simplifier les cessions de titres**. L'opération modifie la forme juridique sans créer de nouvelle société.",
      en: "An SARL is converted into an SAS mainly **to gain operating flexibility, make it easier for investors to come in and simplify share transfers**. The operation changes the legal form without creating a new company.",
    },
  },
  {
    question: {
      fr: "Une transformation de SARL en SAS fait-elle perdre l'ancienneté de l'entreprise ?",
      en: "Does converting an SARL into an SAS make the company lose its seniority?",
    },
    answer: {
      fr: "Non, une transformation de SARL en SAS ne fait pas perdre l'ancienneté de l'entreprise. **La société garde sa personnalité morale d'origine, son immatriculation, son RCCM et son NIU**. De même, les droits et obligations antérieurs subsistent sous la nouvelle forme.",
      en: "No, converting an SARL into an SAS does not make the company lose its seniority. **The company keeps its original legal personality, its registration, its RCCM and its NIU**. Likewise, its earlier rights and obligations continue under the new form.",
    },
  },
  {
    question: {
      fr: "Quelles sont les étapes clés de la transformation d'une SARL en SAS ?",
      en: "What are the key steps in converting an SARL into an SAS?",
    },
    answer: {
      fr: `
        La transformation d'une SARL en SAS se déroule en six étapes clés :
        - faire désigner, si la SARL n'a pas de commissaire aux comptes, un commissaire à la transformation (par la juridiction compétente, sauf accord unanime des associés, art. 187-1 AUSCGIE) ;
        - obtenir son rapport et celui du commissaire aux comptes certifiant que les capitaux propres sont au moins égaux au capital social (art. 374 et 375) ;
        - adopter la décision à l'unanimité des associés (art. 853-6 AUSCGIE), avec approbation expresse de l'évaluation des biens au procès-verbal ;
        - rédiger les nouveaux statuts ;
        - publier une annonce légale ;
        - puis déposer le dossier au greffe.
        L'inscription au RCCM est actualisée dans les 30 jours suivant la modification.
      `,
      en: `
        Converting an SARL into an SAS takes place in six key steps:
        - if the SARL has no statutory auditor, have a conversion auditor appointed (by the competent court, unless the partners agree unanimously, Art. 187-1 AUSCGIE);
        - obtain that auditor's report and the statutory auditor's report certifying that equity is at least equal to the share capital (Art. 374 and 375);
        - adopt the decision unanimously among the partners (Art. 853-6 AUSCGIE), with express approval of the valuation of the assets in the minutes;
        - draft the new articles of association;
        - publish a legal notice;
        - then lodge the file with the court registry.
        The RCCM entry is updated within 30 days of the amendment.
      `,
    },
  },
  {
    question: {
      fr: "La responsabilité des associés change-t-elle en SAS ?",
      en: "Does the partners' liability change in an SAS?",
    },
    answer: {
      fr: "En principe, **la responsabilité des associés d'une SAS est limitée au montant de leurs apports**, comme dans une SARL. Elle ne change donc pas avec la transformation. Un associé peut toutefois engager sa responsabilité personnelle dans certains cas, par exemple s'il se porte caution d'un emprunt de la société ou commet une faute de gestion en tant que dirigeant.",
      en: "As a rule, **the liability of the partners of an SAS is limited to the amount of their contributions**, as in an SARL. It therefore does not change with the conversion. A partner may nevertheless incur personal liability in certain cases, for example by standing surety for a company loan or by committing a management fault as a director.",
    },
  },
  {
    question: {
      fr: "Quel est l'intérêt d'être en SAS ?",
      en: "What is the benefit of being an SAS?",
    },
    answer: {
      fr: "L'intérêt principal d'être en SAS (société par actions simplifiée) **réside dans sa grande liberté d'organisation, la protection du patrimoine personnel des associés et son adaptation aux projets évolutifs ou aux levées de fonds**.",
      en: "The main benefit of being an SAS (simplified joint-stock company) **lies in its great freedom of organization, the protection of the partners' personal assets and its suitability for evolving projects or fundraising**.",
    },
  },
  {
    question: {
      fr: "Est-il obligatoire d'enregistrer la transformation d'une SARL en SAS ?",
      en: "Is it mandatory to register the conversion of an SARL into an SAS?",
    },
    answer: {
      fr: "Oui, il est obligatoire d'accomplir la formalité d'enregistrement et de publicité légale lors de la transformation d'une SARL en SAS au Cameroun. **La société conserve son identité juridique, mais la modification de sa forme juridique doit être officiellement actée et publiée pour être opposable aux tiers**.",
      en: "Yes, the registration and legal publicity formality is mandatory when converting an SARL into an SAS in Cameroon. **The company keeps its legal identity, but the change of its legal form must be officially recorded and published to be enforceable against third parties**.",
    },
  },
  {
    question: {
      fr: "Quels documents de la SARL faut-il préparer ?",
      en: "Which SARL documents must be prepared?",
    },
    answer: {
      fr: `
        Pour transformer une SARL en SAS, il faut préparer :
        - les statuts actuels de la SARL ;
        - le procès-verbal constatant la décision unanime des associés ;
        - les nouveaux statuts de SAS ;
        - le rapport du commissaire aux comptes prévu à l'article 375 de l'AUSCGIE et, le cas échéant, celui du commissaire à la transformation ;
        - l'attestation d'annonce légale et les pièces justificatives de la société.
        **Le rapport de l'article 375 est toujours exigé ; celui du commissaire à la transformation l'est lorsque la SARL n'a pas de commissaire aux comptes (art. 187-1)**.
      `,
      en: `
        To convert an SARL into an SAS, you need to prepare:
        - the current articles of association of the SARL;
        - the minutes recording the partners' unanimous decision;
        - the new SAS articles of association;
        - the statutory auditor's report provided for in Article 375 of the AUSCGIE and, where applicable, the conversion auditor's report;
        - the legal notice certificate and the company's supporting documents.
        **The Article 375 report is always required; the conversion auditor's report is required when the SARL has no statutory auditor (Art. 187-1)**.
      `,
    },
  },
  {
    question: {
      fr: "La transformation modifie-t-elle le numéro RCCM ?",
      en: "Does the conversion change the RCCM number?",
    },
    answer: {
      fr: "Non, la transformation d'une SARL en SAS ne modifie pas le numéro RCCM. **La société conserve son immatriculation et son NIU, car l'article 181 de l'AUSCGIE écarte toute création d'une personne morale nouvelle**. Seules les mentions relatives à la forme juridique sont actualisées au greffe.",
      en: "No, converting an SARL into an SAS does not change the RCCM number. **The company keeps its registration and its NIU, because Article 181 of the AUSCGIE rules out any creation of a new legal entity**. Only the entries relating to the legal form are updated at the court registry.",
    },
  },
  {
    question: {
      fr: "Quelle majorité est requise pour transformer une SARL en SAS ?",
      en: "What majority is required to convert an SARL into an SAS?",
    },
    answer: {
      fr: "**Transformer une SARL en SAS nécessite l'unanimité des associés, qui adoptent les nouveaux statuts (art. 853-6 et 359 AUSCGIE). Une décision prise à une autre majorité est nulle**. Cette règle s'explique par la grande liberté statutaire de la SAS, qui modifie l'équilibre entre associés. Nous vérifions avec vous les règles applicables à votre société.",
      en: "**Converting an SARL into an SAS requires the unanimity of the partners, who adopt the new articles of association (Art. 853-6 and 359 AUSCGIE). A decision taken by any other majority is void**. This rule is explained by the great statutory freedom of the SAS, which changes the balance between partners. We check with you the rules that apply to your company.",
    },
  },
];
