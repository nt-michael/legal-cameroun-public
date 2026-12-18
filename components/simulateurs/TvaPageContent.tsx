import { FAQInlineText } from '@/components/creation/FAQSection';
import { tvaFaq } from '@/lib/simulateur-tva-faq';

// Text under the VAT simulator (/simulateurs/tva), from the SEO brief of 2026-12-18.
// French only: the brief gives no English text, so the English page shows the tool alone.
// It is rendered on the server, so the whole text is in the HTML that search engines read.
// Writing rules of the strings: [text](/page) is a link and **text** is bold (lib/faq-answer.ts).

// A non-breaking space keeps "100 000", "19,25 %" and "500 000 FCFA" on one line.
function keepNumbersTogether(text: string): string {
  return text.replace(/(\d) (?=\d)/g, '$1\u00a0').replace(/ (%|FCFA)/g, '\u00a0$1');
}

function Rich({ text }: { text: string }) {
  return <FAQInlineText text={keepNumbersTogether(text)} />;
}

const h2ClassName = 'text-2xl font-bold text-gray-900 dark:text-white';
const h3ClassName = 'text-xl font-semibold text-gray-900 dark:text-white';
const pClassName = 'text-gray-600 dark:text-gray-400 leading-relaxed';
const thClassName = 'px-4 py-3 font-semibold text-gray-900 dark:text-white align-top';
const tdClassName = 'px-4 py-3 text-gray-600 dark:text-gray-400 align-top';

function H2({ children }: { children: string }) {
  return (
    <h2 className={h2ClassName}>
      <Rich text={children} />
    </h2>
  );
}

function H3({ children }: { children: string }) {
  return (
    <h3 className={h3ClassName}>
      <Rich text={children} />
    </h3>
  );
}

function P({ children }: { children: string }) {
  return (
    <p className={pClassName}>
      <Rich text={children} />
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300 marker:text-primary-600">
      {items.map((item) => (
        <li key={item} className="leading-relaxed">
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

// A wide table scrolls sideways inside its frame on a phone; the page itself does not.
function TableWrapper({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      className="table-wrapper overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700"
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      {children}
    </div>
  );
}

const rates: [string, string][] = [
  [
    '19,25 % (taux général)',
    'Biens et services courants. Ce taux comprend un taux principal de 17,5 % et les centimes additionnels communaux (CAC), égaux à 10 % du principal.',
  ],
  [
    '10 % (taux réduit)',
    'Logement social : vente, location et intérêts des prêts immobiliers, depuis la loi de finances 2026.',
  ],
  ['0 % (taux zéro)', 'Exportations de biens et de services.'],
  ['Exonération', 'Opérations listées à l’article 128 du Code général des impôts.'],
];

const correspondence: [string, string, string][] = [
  ['10 000', '1 925', '11 925'],
  ['50 000', '9 625', '59 625'],
  ['100 000', '19 250', '119 250'],
  ['500 000', '96 250', '596 250'],
  ['1 000 000', '192 500', '1 192 500'],
  ['5 000 000', '962 500', '5 962 500'],
];

export default function TvaPageContent() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 space-y-12">
          {/* Rates */}
          <div className="space-y-4">
            <H2>La TVA au Cameroun en 2026 : taux applicables</H2>
            <P>
              La TVA est un impôt sur la consommation. L’entreprise la facture à ses clients, puis la reverse à l’État après avoir retiré la TVA payée sur ses propres achats. C’est donc le client final qui la supporte.
            </P>
            <TableWrapper label="Taux de TVA au Cameroun en 2026">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Taux de TVA au Cameroun en 2026</caption>
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th scope="col" className={thClassName}>Taux</th>
                    <th scope="col" className={thClassName}>Opérations concernées</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {rates.map(([rate, scope]) => (
                    <tr key={rate}>
                      <th scope="row" className={`${thClassName} font-medium whitespace-nowrap`}>
                        <Rich text={rate} />
                      </th>
                      <td className={tdClassName}>
                        <Rich text={scope} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrapper>
          </div>

          {/* How VAT is calculated */}
          <div className="space-y-4">
            <H2>Comment se calcule la TVA au Cameroun ?</H2>
            <P>
              La TVA se calcule toujours sur le prix hors taxes (HT). Le prix toutes taxes comprises (TTC) est la somme du HT et de la TVA.
            </P>

            <div className="space-y-4 pt-2">
              <H3>Passer du HT au TTC</H3>
              <List items={['TVA = HT × 19,25 %', 'TTC = HT × 1,1925']} />
              <P>
                Exemple pour une facture de 100 000 FCFA HT : la TVA principale est de 17 500 FCFA et les CAC de 1 750 FCFA. La TVA totale est donc de 19 250 FCFA, pour un prix de 119 250 FCFA TTC.
              </P>
            </div>

            <div className="space-y-4 pt-2">
              <H3>Passer du TTC au HT</H3>
              <List items={['HT = TTC ÷ 1,1925', 'TVA comprise = TTC − HT, ou TTC × 0,1614']} />
              <P>Exemple pour un prix de 500 000 FCFA TTC : le HT est de 419 287 FCFA et la TVA de 80 713 FCFA.</P>
              <P>
                Erreur fréquente : retirer 19,25 % du prix TTC donne un résultat faux. Dans l’exemple, 500 000 − 19,25 % = 403 750 FCFA, soit 15 537 FCFA de moins que le vrai HT. La TVA se calcule sur le HT, pas sur le TTC.
              </P>
            </div>

            <div className="space-y-4 pt-2">
              <H3>Tableau de correspondance HT / TVA / TTC</H3>
              <TableWrapper label="Tableau de correspondance HT, TVA et TTC">
                <table className="w-full text-left text-sm min-w-[32rem]">
                  <caption className="sr-only">Correspondance entre montant HT, TVA à 19,25 % et montant TTC, en FCFA</caption>
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th scope="col" className={thClassName}>Montant HT (FCFA)</th>
                      <th scope="col" className={thClassName}>
                        <Rich text="TVA à 19,25 % (FCFA)" />
                      </th>
                      <th scope="col" className={thClassName}>Montant TTC (FCFA)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {correspondence.map(([ht, tva, ttc]) => (
                      <tr key={ht}>
                        <th scope="row" className={`${thClassName} font-medium tabular-nums`}>
                          <Rich text={ht} />
                        </th>
                        <td className={`${tdClassName} tabular-nums`}>
                          <Rich text={tva} />
                        </td>
                        <td className={`${tdClassName} tabular-nums`}>
                          <Rich text={ttc} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableWrapper>
            </div>
          </div>

          {/* VAT to pay */}
          <div className="space-y-4">
            <H2>Comment calculer la TVA à décaisser ?</H2>
            <P>Chaque mois, l’entreprise reverse à l’État la différence entre la TVA qu’elle a facturée et celle qu’elle a payée.</P>
            <p className="rounded-2xl bg-gray-50 dark:bg-gray-800 px-5 py-4 text-center font-semibold text-gray-900 dark:text-white">
              TVA à décaisser = TVA collectée − TVA déductible
            </p>

            <div className="space-y-4 pt-2">
              <H3>TVA collectée et TVA déductible</H3>
              <List
                items={[
                  'La TVA collectée est la TVA facturée aux clients sur les ventes.',
                  'La TVA déductible (ou récupérable) est la TVA payée sur les achats, les frais et les investissements de l’entreprise. Les salaires n’en font pas partie, leur coût s’évalue à part avec un [simulateur de salaire net](/simulateurs/salaire).',
                ]}
              />
              <P>
                Pour déduire la TVA, l’entreprise doit relever du régime du réel et détenir des factures conformes, issues du système de facturation de l’administration fiscale. Une dépense payée en espèces au-delà de 100 000 FCFA ne donne pas droit à déduction. Si la TVA déductible dépasse la TVA collectée, l’écart forme un crédit de TVA.
              </P>
            </div>

            <div className="space-y-4 pt-2">
              <H3>Exemple de déclaration mensuelle</H3>
              <TableWrapper label="Exemple de déclaration mensuelle de TVA">
                <table className="w-full text-left text-sm min-w-[32rem]">
                  <caption className="sr-only">Exemple de déclaration mensuelle de TVA, en FCFA</caption>
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th scope="col" className={thClassName}>Opérations du mois</th>
                      <th scope="col" className={thClassName}>Montant HT (FCFA)</th>
                      <th scope="col" className={thClassName}>TVA (FCFA)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    <tr>
                      <th scope="row" className={`${thClassName} font-medium`}>Ventes (TVA collectée)</th>
                      <td className={`${tdClassName} tabular-nums`}><Rich text="10 000 000" /></td>
                      <td className={`${tdClassName} tabular-nums`}><Rich text="1 925 000" /></td>
                    </tr>
                    <tr>
                      <th scope="row" className={`${thClassName} font-medium`}>Achats et frais (TVA déductible)</th>
                      <td className={`${tdClassName} tabular-nums`}><Rich text="6 000 000" /></td>
                      <td className={`${tdClassName} tabular-nums`}><Rich text="1 155 000" /></td>
                    </tr>
                  </tbody>
                  <tfoot className="border-t-2 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th scope="row" colSpan={2} className={thClassName}>TVA à décaisser</th>
                      <td className={`${thClassName} tabular-nums`}><Rich text="770 000" /></td>
                    </tr>
                  </tfoot>
                </table>
              </TableWrapper>
              <P>
                La déclaration est mensuelle. Elle se dépose en ligne, avec le paiement, avant le 15 du mois suivant, et reste obligatoire même sans activité (déclaration « néant »). Un oubli entraîne des pénalités : si ce suivi mensuel vous prend trop de temps, vous pouvez [le confier à nos comptables](/contact).
              </P>
            </div>
          </div>

          {/* Who charges VAT */}
          <div className="space-y-4">
            <H2>Qui doit facturer la TVA au Cameroun ?</H2>
            <P>
              Seules les entreprises relevant du régime du réel collectent la TVA. Ce sont, en règle générale, les entreprises dont le chiffre d&apos;affaires annuel hors taxes atteint 50 millions de FCFA. Certains secteurs y sont rattachés d&apos;office, quel que soit leur chiffre d&apos;affaires : banques, téléphonie, mines ou assurance, par exemple. C&apos;est donc le chiffre d&apos;affaires, et non la forme juridique, qui décide : une [SARL](/creation-entreprise/sarl), une [SAS](/creation-entreprise/sas) ou un [établissement](/creation-entreprise/etablissement) peuvent relever de l&apos;un ou l&apos;autre régime.
            </P>
            <P>
              Les entreprises plus petites relèvent de l&apos;impôt général synthétique (IGS). Elles ne facturent pas la TVA et ne peuvent pas récupérer celle payée sur leurs achats. Votre régime figure sur votre [attestation d&apos;immatriculation fiscale](/fiches-pratiques/immatriculation-avec-atom), délivrée sur la plateforme ATOM. Vous [créez votre entreprise](/creation-entreprise) ? Estimez votre chiffre d&apos;affaires dès le départ pour savoir si vous devrez facturer la TVA.
            </P>
          </div>

          {/* FAQ: same list as the FAQPage structured data */}
          <div className="space-y-6">
            <H2>Questions fréquentes sur la TVA au Cameroun</H2>
            {tvaFaq.map((item) => (
              <div key={item.question} className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  <Rich text={item.question} />
                </h3>
                <P>{item.answer}</P>
              </div>
            ))}
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-200 dark:border-gray-700 pt-6">
              <Rich text="Les résultats de ce simulateur sont donnés à titre indicatif. Pour un cas particulier (exonération, crédit de TVA, régime spécial), [contactez nos comptables](/contact)." />
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
