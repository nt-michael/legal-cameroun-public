import { H2, H3, List, P, Rich, TableWrapper, tdClassName, thClassName } from '@/components/simulateurs/guide-blocks';
import { salaireFaq } from '@/lib/simulateur-salaire-faq';

// Text under the salary simulator (/simulateurs/salaire), from the SEO brief of 2026-12-22.
// French only: the brief gives no English text, so the English page shows the tool alone.
// The worked example (300 000 FCFA gross) must give the same amounts as the simulator:
// if a rate changes in lib/simulateurs-data.ts, update the tables below.

const cnpsBranches: [string, string, string, string][] = [
  ['Pension vieillesse, invalidité, décès', '4,2 %', '4,2 %', 'Brut plafonné à 750 000 FCFA/mois'],
  [
    'Prestations familiales',
    '–',
    '7 % (5,65 % agricole, 3,7 % enseignement privé)',
    'Brut plafonné à 750 000 FCFA/mois',
  ],
  ['Accidents du travail', '–', '1,75 %, 2,5 % ou 5 % selon le risque', 'Totalité du salaire'],
];

const irppScale: [string, string, string][] = [
  ['Jusqu’à 2 000 000 FCFA', '10 %', '11 %'],
  ['De 2 000 001 à 3 000 000 FCFA', '15 %', '16,5 %'],
  ['De 3 000 001 à 5 000 000 FCFA', '25 %', '27,5 %'],
  ['Au-delà de 5 000 000 FCFA', '35 %', '38,5 %'],
];

const employeeDeductions: [string, string][] = [
  ['CNPS pension (4,2 %)', '12 600'],
  ['IRPP', '15 573'],
  ['CAC (10 % de l’IRPP)', '1 557'],
  ['Crédit foncier (1 %)', '3 000'],
  ['Redevance audiovisuelle', '3 250'],
  ['Taxe de développement local', '2 000'],
];

const employerCharges: [string, string][] = [
  ['CNPS pension (4,2 %)', '12 600'],
  ['Prestations familiales (7 %)', '21 000'],
  ['Accidents du travail (1,75 %)', '5 250'],
  ['Crédit foncier (1,5 %)', '4 500'],
  ['FNE (1 %)', '3 000'],
];

// The two payslip tables have the same shape: the lines, their total, then the final amount.
function PayslipTable({
  label,
  firstColumn,
  rows,
  totals,
}: {
  label: string;
  firstColumn: string;
  rows: [string, string][];
  totals: [string, string][];
}) {
  return (
    <TableWrapper label={label}>
      <table className="w-full text-left text-sm">
        <caption className="sr-only">
          <Rich text={label} />
        </caption>
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th scope="col" className={thClassName}>{firstColumn}</th>
            <th scope="col" className={`${thClassName} text-right`}>Montant (FCFA)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {rows.map(([name, amount]) => (
            <tr key={name}>
              <th scope="row" className={`${thClassName} font-medium`}>
                <Rich text={name} />
              </th>
              <td className={`${tdClassName} text-right tabular-nums`}>
                <Rich text={amount} />
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t-2 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800">
          {totals.map(([name, amount]) => (
            <tr key={name}>
              <th scope="row" className={thClassName}>{name}</th>
              <td className={`${thClassName} text-right tabular-nums`}>
                <Rich text={amount} />
              </td>
            </tr>
          ))}
        </tfoot>
      </table>
    </TableWrapper>
  );
}

export default function SalairePageContent() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 space-y-12">
          {/* From gross to net */}
          <div className="space-y-4">
            <H2>Comment calculer son salaire avec sa fiche de paie ?</H2>
            <P>
              Le salaire net est ce qui reste du salaire brut après les retenues obligatoires. L’employeur prélève chaque mois les cotisations sociales (CNPS) et plusieurs impôts et taxes (IRPP, CAC, Crédit foncier, redevance audiovisuelle, taxe de développement local), puis les reverse à la CNPS et à l’administration fiscale.
            </P>
            <p className="rounded-2xl bg-gray-50 dark:bg-gray-800 px-5 py-4 text-center font-semibold text-gray-900 dark:text-white">
              Salaire net = Salaire brut − CNPS − IRPP − CAC − Crédit foncier − RAV − TDL
            </p>

            <div className="space-y-4 pt-2">
              <H3>Les cotisations CNPS (part salarié et part employeur)</H3>
              <P>
                Le salarié ne cotise qu’à une seule branche, la pension vieillesse, invalidité et décès (PVID). Toutes les autres branches sont à la charge de l’employeur.
              </P>
              <TableWrapper label="Cotisations CNPS : part salarié et part employeur">
                <table className="w-full text-left text-sm min-w-[40rem]">
                  <caption className="sr-only">Cotisations CNPS : part salarié et part employeur</caption>
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th scope="col" className={thClassName}>Branche</th>
                      <th scope="col" className={thClassName}>Part salarié</th>
                      <th scope="col" className={thClassName}>Part employeur</th>
                      <th scope="col" className={thClassName}>Assiette</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {cnpsBranches.map(([branch, employee, employer, base]) => (
                      <tr key={branch}>
                        <th scope="row" className={`${thClassName} font-medium`}>
                          <Rich text={branch} />
                        </th>
                        <td className={tdClassName}><Rich text={employee} /></td>
                        <td className={tdClassName}><Rich text={employer} /></td>
                        <td className={tdClassName}><Rich text={base} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableWrapper>
              <P>
                À cause du plafond, la cotisation pension d’un salarié ne peut pas dépasser 31 500 FCFA par mois (750 000 × 4,2 %), même pour un salaire plus élevé.
              </P>
            </div>

            <div className="space-y-4 pt-2">
              <H3>Le barème de l’IRPP sur les salaires en 2026</H3>
              <P>
                L’IRPP n’est pas calculé sur le salaire brut, mais sur un revenu net imposable obtenu en quatre étapes :
              </P>
              <List
                ordered
                items={[
                  'On part du salaire brut taxable annuel (primes et avantages compris) ;',
                  'On retire un abattement de 30 % pour frais professionnels ;',
                  'On retire les cotisations CNPS du salarié ;',
                  'On retire un abattement fixe de 500 000 FCFA par an (environ 41 667 FCFA par mois).',
                ]}
              />
              <P>On applique ensuite le barème progressif suivant au revenu obtenu :</P>
              <TableWrapper label="Barème de l’IRPP sur les salaires en 2026">
                <table className="w-full text-left text-sm min-w-[32rem]">
                  <caption className="sr-only">Barème de l’IRPP sur les salaires en 2026</caption>
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th scope="col" className={thClassName}>Revenu net imposable annuel</th>
                      <th scope="col" className={thClassName}>Taux IRPP</th>
                      <th scope="col" className={thClassName}>
                        <Rich text="Taux réel avec CAC (10 %)" />
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {irppScale.map(([income, rate, rateWithCac]) => (
                      <tr key={income}>
                        <th scope="row" className={`${thClassName} font-medium`}>
                          <Rich text={income} />
                        </th>
                        <td className={`${tdClassName} tabular-nums`}><Rich text={rate} /></td>
                        <td className={`${tdClassName} tabular-nums`}><Rich text={rateWithCac} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableWrapper>
              <P>
                Les centimes additionnels communaux (CAC) s’ajoutent à l’impôt : ils représentent 10 % du montant de l’IRPP. Aucune retenue d’IRPP n’est faite lorsque le salaire mensuel ne dépasse pas 62 000 FCFA.
              </P>
            </div>

            <div className="space-y-4 pt-2">
              <H3>Les autres retenues sur salaire (CFC, RAV, TDL)</H3>
              <List
                items={[
                  'Crédit foncier du Cameroun (CFC) : 1 % du salaire brut taxable pour le salarié, 1,5 % pour l’employeur.',
                  'Redevance audiovisuelle (RAV) : un montant forfaitaire qui dépend de la tranche de salaire, de 0 à 13 000 FCFA par mois.',
                  'Taxe de développement local (TDL) : un montant forfaitaire mensuel, lui aussi par tranche de salaire, versé à la commune.',
                  'Fonds national de l’emploi (FNE) : 1 % du salaire, uniquement à la charge de l’employeur.',
                ]}
              />
            </div>
          </div>

          {/* Worked example */}
          <div className="space-y-4">
            <H2>Exemple de fiche de paie : salaire brut de 300 000 FCFA</H2>
            <P>Cas d’un salarié du secteur privé, régime général, sans avantages en nature.</P>
            <P>**Calcul de l’IRPP (mensuel)**</P>
            <List
              items={[
                'Salaire brut : 300 000 FCFA',
                'Après l’abattement de 30 % : 210 000 FCFA',
                'Moins la CNPS salarié (12 600) : 197 400 FCFA',
                'Moins l’abattement de 41 667 : 155 733 FCFA imposables',
                'IRPP au taux de 10 % : 15 573 FCFA',
              ]}
            />

            <div className="space-y-4 pt-2">
              <H3>Les retenues du salarié</H3>
              <PayslipTable
                label="Retenues du salarié pour un salaire brut de 300 000 FCFA"
                firstColumn="Retenue"
                rows={employeeDeductions}
                totals={[
                  ['Total des retenues', '37 980'],
                  ['Salaire net à payer', '262 020'],
                ]}
              />
              <P>Ce salarié touche donc environ 87 % de son salaire brut.</P>
            </div>

            <div className="space-y-4 pt-2">
              <H3>Le coût total pour l’employeur</H3>
              <PayslipTable
                label="Charges patronales pour un salaire brut de 300 000 FCFA"
                firstColumn="Charge patronale"
                rows={employerCharges}
                totals={[
                  ['Total des charges patronales', '46 350'],
                  ['Coût total employeur', '346 350'],
                ]}
              />
              <P>Pour embaucher ce salarié, l’entreprise débourse environ 15 % de plus que son salaire brut.</P>
            </div>
          </div>

          {/* FAQ: same list as the FAQPage structured data */}
          <div className="space-y-6">
            <H2>Questions fréquentes sur le calcul du salaire</H2>
            {salaireFaq.map((item) => (
              <div key={item.question} className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  <Rich text={item.question} />
                </h3>
                <P>{item.answer}</P>
              </div>
            ))}
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-200 dark:border-gray-700 pt-6">
              <Rich text="Les montants de ce simulateur sont donnés à titre indicatif. Pour une paie complexe (avantages en nature, primes exceptionnelles, régimes particuliers), [contactez nos comptables](/contact)." />
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
