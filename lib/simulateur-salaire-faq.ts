// Questions and answers of the salary simulator page (/simulateurs/salaire), in French only:
// the SEO brief of 2026-12-22 gives no English text. The visible FAQ and the structured
// data (components/seo/SimulateurSalaireJsonLd.tsx) both read this list, so they always say
// the same thing word for word. Edit an answer here and both change.
export interface SalaireFaqItem {
  question: string;
  answer: string;
}

export const salaireFaq: SalaireFaqItem[] = [
  {
    question: 'Comment calculer son salaire avec sa fiche de paie ?',
    answer:
      "Partez du salaire brut indiqué sur la fiche de paie, puis retirez chaque retenue : cotisation CNPS (4,2 %), IRPP, CAC (10 % de l'IRPP), Crédit foncier (1 %), redevance audiovisuelle et taxe de développement local. Le résultat est le net à payer. Comparez-le avec le résultat du simulateur pour vérifier votre paie.",
  },
  {
    question: 'Quelle est la formule pour calculer le salaire ?',
    answer:
      'Le salaire brut mensuel se calcule ainsi : salaire de base (fixé par le contrat ou la convention collective) + heures supplémentaires + primes et indemnités + avantages en nature (logement, véhicule, etc.). Ce montant brut sert ensuite de base au calcul des cotisations CNPS et des impôts retenus sur salaire.',
  },
  {
    question: 'Comment calculer mon salaire net en ligne ?',
    answer:
      "Utilisez le simulateur gratuit de cette page. Saisissez votre salaire brut mensuel pour obtenir en quelques secondes votre salaire net, le détail de chaque retenue (CNPS, IRPP, CAC, Crédit foncier, RAV, TDL) et le coût total pour l'employeur. Les calculs suivent les barèmes en vigueur au Cameroun en 2026.",
  },
  {
    question: 'Quelle est la formule pour calculer le salaire net ?',
    answer:
      "Au Cameroun, salaire net = salaire brut − CNPS (4,2 %) − IRPP − CAC (10 % de l'IRPP) − Crédit foncier (1 %) − RAV − TDL. L'IRPP est calculé sur le revenu imposable : le brut moins un abattement de 30 %, moins la cotisation CNPS, moins 500 000 FCFA par an. Pour un brut de 300 000 FCFA, le net est d'environ 262 000 FCFA.",
  },
  {
    question: 'Quel est le meilleur logiciel gratuit pour calculer le salaire ?',
    answer:
      "Pour un calcul ponctuel, un simulateur en ligne adapté au droit camerounais suffit, comme celui de cette page. Il est gratuit, ne demande aucune inscription et applique automatiquement les taux CNPS et le barème de l'IRPP. Pour gérer la paie de plusieurs salariés chaque mois, un logiciel de paie dédié ou un cabinet spécialisé reste plus adapté.",
  },
  {
    question: 'Comment puis-je simuler ma paie ?',
    answer:
      'Renseignez le salaire brut mensuel, primes comprises, puis lancez le calcul. Le simulateur affiche le détail des retenues côté salarié et des charges côté employeur. Vous pouvez tester plusieurs montants pour préparer une négociation salariale ou budgétiser une embauche.',
  },
];
