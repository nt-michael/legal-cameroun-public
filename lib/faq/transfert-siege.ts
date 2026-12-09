import type { FAQItem } from '@/lib/creation-data';

// FAQ of the page /modification-entreprise/transfert-siege.
// French text: validated by the firm's lawyers on 2026-12-08 (Jira KAN-16). Change it only with
// their agreement. English text: a translation of the French, not reviewed by a lawyer.
// Writing rules of an answer (lib/faq-answer.ts): one line = one paragraph, a line starting
// with "- " = one bullet, **text** = bold, [text](address) = a link.
export const transfertSiegeFaq: FAQItem[] = [
  {
    question: {
      fr: "Quels documents fournir pour un transfert de siège social ?",
      en: "Which documents are needed for a registered office transfer?",
    },
    answer: {
      fr: "Un transfert de siège social demande trois documents principaux : le procès-verbal de l'organe compétent, les statuts mis à jour et signés et un justificatif du nouveau siège, soit **un bail, un titre de propriété ou une attestation de domiciliation**. Un transfert hors ressort nécessite en plus le certificat de radiation du greffe d'origine. Nous vérifions chaque pièce avant dépôt.",
      en: "A registered office transfer requires three main documents: the minutes of the competent body, the updated and signed articles of association, and proof of the new registered office, namely **a lease, a title deed or a domiciliation certificate**. A transfer outside the court's jurisdiction also requires the deregistration certificate from the original registry. We check every document before filing.",
    },
  },
  {
    question: {
      fr: "Comment rédiger un procès-verbal de transfert de siège social ?",
      en: "How do I draft minutes for a registered office transfer?",
    },
    answer: {
      fr: "Un procès-verbal de transfert de siège social reprend l'identité de la société, la date et le lieu de la réunion, l'ancienne et la nouvelle adresse du siège, la résolution adoptée et la désignation du mandataire chargé des formalités. **Le procès-verbal est signé selon les règles propres à chaque forme de société (dans une SARL, par chaque associé présent, ou par le gérant en cas de consultation écrite, art. 342 AUSCGIE ; par l'associé unique dans une société unipersonnelle), puis déposé au greffe avec les statuts mis à jour**. Nous rédigeons ce document pour votre dossier.",
      en: "Minutes for a registered office transfer state the company's identity, the date and place of the meeting, the old and new addresses of the registered office, the resolution adopted and the appointment of the agent in charge of the formalities. **The minutes are signed according to the rules specific to each company form (in an SARL, by each partner present, or by the manager in the case of a written consultation, Art. 342 AUSCGIE; by the sole partner in a single-member company), then filed with the court registry together with the updated articles**. We draft this document for your file.",
    },
  },
  {
    question: {
      fr: "Quelles démarches sont nécessaires pour transférer son siège ?",
      en: "What steps are required to transfer a registered office?",
    },
    answer: {
      fr: "Transférer son siège suppose quatre démarches : **la décision de l'organe compétent, la mise à jour des statuts, la publication d'une annonce légale et le dépôt au greffe**. Dans le même ressort du tribunal, une inscription modificative au RCCM suffit ; hors ressort, le greffe d'origine radie la société et le nouveau greffe la réimmatricule. La DGI est informée dans les 15 jours.",
      en: "Transferring a registered office involves four steps: **the decision of the competent body, the update of the articles of association, the publication of a legal notice and the filing with the court registry**. Within the same court's jurisdiction, an amending entry in the RCCM is enough; outside it, the original registry deregisters the company and the new registry re-registers it. The tax administration (DGI) is informed within 15 days.",
    },
  },
  {
    question: {
      fr: "Puis-je transférer le siège de mon entreprise de Douala vers Yaoundé (ou inversement) ?",
      en: "Can I transfer my company's registered office from Douala to Yaoundé (or the other way round)?",
    },
    answer: {
      fr: "Oui, **vous pouvez transférer le siège de votre entreprise de Douala vers Yaoundé, ou inversement, dès lors que l'organe compétent le décide (associés à la majorité extraordinaire dans une SARL, conseil d'administration sous réserve de ratification dans une SA, organe prévu par les statuts dans une SAS) et que les statuts sont mis à jour**. Le transfert sort du ressort du tribunal : le greffe d'origine radie la société et le nouveau greffe la réimmatricule sur présentation du certificat de radiation. La société reçoit alors un nouveau numéro RCCM.",
      en: "Yes, **you can transfer your company's registered office from Douala to Yaoundé, or the other way round, provided the competent body decides so (partners by extraordinary majority in an SARL, board of directors subject to ratification in an SA, body designated by the articles in an SAS) and the articles of association are updated**. The transfer leaves the court's jurisdiction: the original registry deregisters the company and the new registry re-registers it on presentation of the deregistration certificate. The company then receives a new RCCM number.",
    },
  },
  {
    question: {
      fr: "Quel impact a le transfert de siège sur la fiscalité ?",
      en: "What impact does a registered office transfer have on taxation?",
    },
    answer: {
      fr: "Toute modification substantielle, y compris celle du lieu d'exercice de l'activité, doit être déclarée à la DGI dans les 15 jours, conformément à l'article L1 du Livre des procédures fiscales. **Le dossier fiscal est ensuite rattaché au centre des impôts du nouveau lieu**.",
      en: "Any substantial change, including a change in the place where the business is carried on, must be declared to the tax administration (DGI) within 15 days, in accordance with Article L1 of the Tax Procedures Book (Livre des procédures fiscales). **The tax file is then attached to the tax center of the new location**.",
    },
  },
  {
    question: {
      fr: "Quels justificatifs d'adresse faut-il prévoir ?",
      en: "Which proof of address should I plan for?",
    },
    answer: {
      fr: "Pour un transfert de siège, il faut prévoir un justificatif d'adresse du nouveau siège : **un bail commercial, un titre de propriété ou une attestation de domiciliation**. La pièce doit désigner clairement l'adresse, le preneur ou le propriétaire, et correspondre à l'adresse inscrite dans les statuts. Nous vérifions la cohérence de ces éléments avant le dépôt au greffe.",
      en: "For a registered office transfer, you need proof of address for the new registered office: **a commercial lease, a title deed or a domiciliation certificate**. The document must clearly state the address and the tenant or owner, and match the address written in the articles of association. We check that these details are consistent before filing with the court registry.",
    },
  },
  {
    question: {
      fr: "Faut-il informer les partenaires et clients après le transfert ?",
      en: "Should business partners and customers be informed after the transfer?",
    },
    answer: {
      fr: "Oui, c'est recommandé. La publicité légale (avis dans un journal habilité à recevoir les annonces légales et inscription modificative au RCCM) rend le transfert opposable aux tiers, mais elle ne remplace pas les notifications prévues par vos contrats (baux, crédits, contrats fournisseurs). Une information personnalisée des partenaires et des clients est donc conseillée. Rappelons que **le transfert n'est opposable aux tiers qu'après la publication**. Pensez aussi à vos banques, à la DGI et aux transporteurs. Nous préparons volontiers ce message avec vous.",
      en: "Yes, it is recommended. Legal publicity (a notice in a newspaper authorized to publish legal notices and an amending entry in the RCCM) makes the transfer enforceable against third parties, but it does not replace the notifications required by your contracts (leases, loans, supplier contracts). Informing your business partners and customers individually is therefore advisable. Remember that **the transfer is enforceable against third parties only after publication**. Also think of your banks, the tax administration (DGI) and your carriers. We will gladly prepare this message with you.",
    },
  },
  {
    question: {
      fr: "Quelle est la différence entre la domiciliation et le siège social d'une entreprise ?",
      en: "What is the difference between domiciliation and a company's registered office?",
    },
    answer: {
      fr: "Le siège social est l'adresse juridique de l'entreprise, telle qu'elle figure dans les statuts. La domiciliation est le contrat qui permet de fixer ce siège à une adresse fournie par un domiciliataire (société dont l'activité consiste à héberger le siège social d'autres entreprises). **Le siège fixe le rattachement juridique et fiscal ; la domiciliation est l'un des moyens d'en disposer**.",
      en: "The registered office is the company's legal address, as stated in the articles of association. Domiciliation is the contract that allows this office to be set at an address provided by a domiciliation company (a company whose business is to host the registered office of other companies). **The registered office determines the company's legal and tax attachment; domiciliation is one of the ways to have one**.",
    },
  },
  {
    question: {
      fr: "Quelle est la procédure pour obtenir une autorisation de domiciliation de siège d'une entreprise ?",
      en: "What is the procedure to obtain authorization to domicile a company's registered office?",
    },
    answer: {
      fr: "**L'autorisation de domiciliation s'obtient par la signature d'un contrat de mise à disposition d'adresse avec un domiciliataire**, accompagné de ses justificatifs. Le contrat et les pièces du domiciliataire sont ensuite joints au dossier de l'entreprise pour prouver le siège au greffe et auprès de la DGI.",
      en: "**Domiciliation authorization is obtained by signing an address provision contract with a domiciliation company**, together with its supporting documents. The contract and the domiciliation company's documents are then added to the company's file to prove the registered office to the court registry and to the tax administration (DGI).",
    },
  },
  {
    question: {
      fr: "Quel délai prévoir pour un transfert de siège social ?",
      en: "How long does a registered office transfer take?",
    },
    answer: {
      fr: "**Prévoyez 3 à 4 semaines pour un transfert de siège social en traitement standard, et 10 jours avec le forfait Premium**. Le dépôt au greffe prend 24 à 48 heures ; un transfert hors ressort demande en plus la radiation puis la réimmatriculation. La déclaration à la DGI suit dans les 15 jours.",
      en: "**Allow 3 to 4 weeks for a registered office transfer with standard processing, and 10 days with the Premium package**. Filing with the court registry takes 24 to 48 hours; a transfer outside the court's jurisdiction also requires deregistration followed by re-registration. The declaration to the tax administration (DGI) follows within 15 days.",
    },
  },
];
