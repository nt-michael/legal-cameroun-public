// French title and description of the ATOM fiche, in two periods, from the SEO brief
// "Page ATOM DGI – optimisation SEO et contenu à ajouter" (Chimène, 2026-12-18).
// Until 31 December 2026 they put the re-registration deadline forward. From 1 January 2027
// the deadline has passed, so the page switches by itself to the second pair: nobody has to
// deploy on New Year's Day. The page is rendered at each visit (it reads the language cookie),
// so the switch happens at the first visit after midnight, Douala time (UTC+1).
// No import on purpose: this file can be run on its own to test the switch.

export const ATOM_DEADLINE_PASSED_AT = Date.parse('2027-01-01T00:00:00+01:00');

export interface AtomFrenchMetadata {
  title: string;
  description: string;
}

export function atomFrenchMetadata(now: number = Date.now()): AtomFrenchMetadata {
  if (now < ATOM_DEADLINE_PASSED_AT) {
    return {
      title: 'ATOM DGI : immatriculation et inscription avant le 31/12/2026',
      description:
        'Inscription ou ré-immatriculation sur ATOM (DGI) avant le 31/12/2026 : création du compte, NIU, redevance de 1 000 FCFA, connexion et blocages.',
    };
  }
  // The brief asks to replace "(2026)" with "(2027)" when the page is reviewed for the new year.
  return {
    title: 'ATOM DGI : inscription, immatriculation et connexion (2026)',
    description:
      'Inscription sur ATOM (DGI) pas à pas : création du compte, obtention du NIU, redevance de 1 000 FCFA, connexion et blocages fréquents. Guide à jour 2026.',
  };
}
