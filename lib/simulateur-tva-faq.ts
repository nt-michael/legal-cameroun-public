// Questions and answers of the VAT simulator page (/simulateurs/tva), in French only:
// the SEO brief of 2026-12-18 gives no English text. The visible FAQ and the structured
// data (components/seo/SimulateurTvaJsonLd.tsx) both read this list, so they always say
// the same thing word for word. Edit an answer here and both change.
export interface TvaFaqItem {
  question: string;
  answer: string;
}

export const tvaFaq: TvaFaqItem[] = [
  {
    question: 'Comment se calcule la TVA au Cameroun ?',
    answer:
      "La TVA se calcule sur le prix hors taxes (HT), au taux de 19,25 % : TVA = HT × 19,25 % et TTC = HT × 1,1925. Exemple : pour 100 000 FCFA HT, la TVA est de 19 250 FCFA et le prix TTC de 119 250 FCFA. Pour retrouver le HT à partir d'un prix TTC, divisez le TTC par 1,1925.",
  },
  {
    question: 'Où puis-je trouver un simulateur gratuit pour calculer la TVA ?',
    answer:
      'Le simulateur de cette page est gratuit et ne demande aucune inscription. Il applique le taux camerounais de 19,25 % et calcule en quelques secondes la TVA collectée, la TVA déductible et la TVA nette à reverser, pour préparer votre déclaration mensuelle.',
  },
  {
    question: 'Comment calculer la TVA à décaisser ?',
    answer:
      "TVA à décaisser = TVA collectée sur les ventes − TVA déductible sur les achats. Exemple : 10 000 000 FCFA de ventes HT donnent 1 925 000 FCFA de TVA collectée ; 6 000 000 FCFA d'achats HT donnent 1 155 000 FCFA de TVA déductible ; la TVA à décaisser est donc de 770 000 FCFA. Elle se déclare et se paie avant le 15 du mois suivant.",
  },
  {
    question: 'Quel est le tableau pour calculer la TVA ?',
    answer:
      'Au taux de 19,25 %, trois coefficients suffisent : HT × 1,1925 = TTC ; TTC ÷ 1,1925 = HT ; TTC × 0,1614 = TVA comprise dans un prix TTC. Le tableau de correspondance HT/TTC de cette page donne directement la TVA et le prix TTC pour les montants les plus courants, de 10 000 à 5 000 000 FCFA.',
  },
  {
    question: 'Quel est le taux de TVA au Cameroun en 2026 ?',
    answer:
      "Le taux général est de 19,25 %. Il se compose d'un taux principal de 17,5 % et des centimes additionnels communaux (CAC), égaux à 10 % de ce principal. Les exportations sont taxées à 0 %, et la loi de finances 2026 a instauré un taux réduit de 10 % pour le logement social.",
  },
  {
    question: 'Quels produits sont exonérés de TVA au Cameroun ?',
    answer:
      "La liste complète figure à l'article 128 du Code général des impôts. Elle comprend notamment les produits de première nécessité listés en annexe du CGI, les prestations médicales (soins, hospitalisation, analyses) et l'enseignement scolaire et universitaire agréé. Les exportations ne sont pas exonérées : elles sont taxées au taux zéro, ce qui permet à l'exportateur de récupérer la TVA sur ses achats.",
  },
];
