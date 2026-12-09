import type { FAQItem } from '@/lib/creation-data';

// FAQ of the page /modification-entreprise/dissolution.
// French text: validated by the firm's lawyers on 2026-12-08 (Jira KAN-16). Change it only with
// their agreement. English text: a translation of the French, not reviewed by a lawyer.
// Writing rules of an answer (lib/faq-answer.ts): one line = one paragraph, a line starting
// with "- " = one bullet, **text** = bold, [text](address) = a link.
export const dissolutionFaq: FAQItem[] = [
  {
    question: {
      fr: "Comment se passe une dissolution d'entreprise ?",
      en: "How does a company dissolution work?",
    },
    answer: {
      fr: `
        La fermeture d'une société, régie par le droit OHADA, se déroule en deux étapes :
        - **la dissolution ;**
        - **puis la liquidation**.
        Elle s'achève par la radiation administrative et fiscale. Selon la complexité du dossier, l'ensemble de la procédure dure généralement entre un et six mois.
      `,
      en: `
        Closing a company, which is governed by OHADA law, takes place in two stages:
        - **dissolution;**
        - **then liquidation**.
        It ends with administrative and tax deregistration. Depending on how complex the file is, the whole procedure generally takes between one and six months.
      `,
    },
  },
  {
    question: {
      fr: "Est-il possible de fermer une entreprise du jour au lendemain ?",
      en: "Is it possible to close a company overnight?",
    },
    answer: {
      fr: "Non, **il n'est pas possible de fermer une entreprise du jour au lendemain au Cameroun.** Depuis la loi de finances 2026, toute cessation d'activité, qu'elle soit temporaire ou définitive, est strictement encadrée et exige des démarches légales, fiscales et sociales.",
      en: "No, **it is not possible to close a company overnight in Cameroon.** Since the 2026 Finance Law, any cessation of activity, whether temporary or permanent, is strictly regulated and requires legal, tax and social security formalities.",
    },
  },
  {
    question: {
      fr: "Quelles sont les grandes étapes pour fermer ou dissoudre une société au Cameroun ?",
      en: "What are the main steps to close or dissolve a company in Cameroon?",
    },
    answer: {
      fr: `
        La fermeture d'une société au Cameroun exige :
        - **la dissolution, qui ouvre la liquidation, la personnalité morale subsistant pour les besoins de celle-ci (art. 201 AUSCGIE) ;**
        - **puis la liquidation, qui règle les dettes et partage l'actif**, avant la radiation auprès du Registre du Commerce et du Crédit Mobilier (RCCM) et de l'administration fiscale (DGI).
      `,
      en: `
        Closing a company in Cameroon requires:
        - **dissolution, which opens the liquidation, the legal personality continuing for the purposes of the liquidation (Art. 201 AUSCGIE);**
        - **then liquidation, which settles the debts and distributes the assets**, before deregistration from the Trade and Personal Property Credit Register (RCCM) and with the tax administration (DGI).
      `,
    },
  },
  {
    question: {
      fr: "Quelles sont les conséquences fiscales de la dissolution d'une entreprise ?",
      en: "What are the tax consequences of dissolving a company?",
    },
    answer: {
      fr: "Au Cameroun, la dissolution d'une entreprise entraîne l'imposition immédiate des résultats et des plus-values non encore taxés, la régularisation de la TVA, le paiement des droits d'enregistrement dans le mois de l'acte, et la taxation du boni de liquidation à l'IRCM lors du partage de l'actif net. Depuis la loi de finances 2026, elle impose aussi une déclaration préalable de cessation, à déposer au moins trois mois à l'avance, et une déclaration de clôture dans les trois mois suivants, sous peine d'amendes et de responsabilité solidaire des dirigeants.",
      en: "In Cameroon, dissolving a company triggers the immediate taxation of profits and capital gains not yet taxed, the regularization of VAT, the payment of registration duties within one month of the deed, and the taxation of the liquidation surplus under the IRCM (tax on income from movable capital) when net assets are distributed. Since the 2026 Finance Law, it also requires a prior declaration of cessation, to be filed at least three months in advance, and a closing declaration within the following three months, on pain of fines and joint liability of the directors.",
    },
  },
  {
    question: {
      fr: "Quels risques est-ce que j'encours si je cesse mon activité sans faire les démarches ?",
      en: "What risks do I run if I stop my activity without completing the formalities?",
    },
    answer: {
      fr: "Si vous cessez votre activité sans accomplir les démarches, l'entreprise reste juridiquement active : les obligations déclaratives et les pénalités continuent, les dettes persistent et la responsabilité du dirigeant peut être engagée. **Une cessation de fait ne libère pas la société de ses obligations envers la DGI et ses créanciers**.",
      en: "If you stop your activity without completing the formalities, the company remains legally active: filing obligations and penalties continue, debts remain and the director's liability may be engaged. **A de facto cessation does not release the company from its obligations towards the tax administration (DGI) and its creditors**.",
    },
  },
  {
    question: {
      fr: "Est-il obligatoire de faire un bilan de dissolution ?",
      en: "Is a dissolution balance sheet mandatory?",
    },
    answer: {
      fr: "Le bilan de dissolution, en tant que document intermédiaire distinct, n'est pas imposé comme une étape formelle à part entière dans la procédure OHADA au Cameroun. En revanche, établir des **états financiers de cessation ou de liquidation** est indispensable sur le plan fiscal et comptable pour arrêter les comptes et clôturer le dossier. Sur le plan OHADA, le liquidateur doit en outre déposer au RCCM ses comptes définitifs, avec la décision des associés ou la décision de justice qui les approuve (art. 219 AUSCGIE).",
      en: "A dissolution balance sheet, as a separate interim document, is not imposed as a formal step in its own right in the OHADA procedure in Cameroon. However, preparing **cessation or liquidation financial statements** is essential for tax and accounting purposes, in order to close the accounts and the file. Under OHADA law, the liquidator must also file the final accounts with the RCCM, together with the partners' decision or the court decision approving them (Art. 219 AUSCGIE).",
    },
  },
  {
    question: {
      fr: "Que devient le personnel salarié lors d'une fermeture d'entreprise ?",
      en: "What happens to employees when a company closes?",
    },
    answer: {
      fr: "Lors de la fermeture d'une entreprise, **le personnel salarié fait l'objet d'un licenciement pour motif économique ou d'un transfert de contrat si l'activité est reprise**. Le Code du travail camerounais encadre cette rupture pour garantir les droits financiers et administratifs des employés ; en cas de procédure collective, l'AUPCAP prévoit aussi des règles propres aux licenciements.",
      en: "When a company closes, **employees are dismissed on economic grounds, or their contracts are transferred if the business is taken over**. The Cameroonian Labour Code regulates this termination in order to guarantee employees' financial and administrative rights; in the event of collective proceedings, the AUPCAP also lays down specific rules for dismissals.",
    },
  },
  {
    question: {
      fr: "Est-il possible de faire une dissolution d'entreprise avec des dettes ?",
      en: "Is it possible to dissolve a company that has debts?",
    },
    answer: {
      fr: "Une entreprise endettée peut être fermée. Toutefois, la procédure varie selon sa solvabilité : **si la société peut payer ses dettes exigibles, une liquidation amiable suffit ; si elle est en cessation des paiements (impossibilité de faire face au passif exigible avec l'actif disponible), elle relève des procédures collectives de l'AUPCAP** : le dirigeant doit déclarer la cessation des paiements dans les 30 jours, et le tribunal ouvre un redressement judiciaire ou, si le redressement est impossible, une liquidation des biens.",
      en: "A company in debt can be closed. However, the procedure depends on its solvency: **if the company can pay its debts as they fall due, a voluntary liquidation is enough; if it is in cessation of payments (unable to meet its due liabilities with its available assets), it falls under the collective proceedings of the AUPCAP**: the director must declare the cessation of payments within 30 days, and the court opens a judicial reorganization or, if reorganization is impossible, a liquidation of assets.",
    },
  },
];
