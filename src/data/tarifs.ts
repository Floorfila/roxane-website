// Tarif unique, le même pour une séance couple, famille ou solo.
// null tant que Roxane ne l'a pas donné : le site affiche « Tarif à venir » (à ne pas publier ainsi).
export const tarifHoraire: number | null = null;

export const prixHeure = (lang: 'fr' | 'en') =>
  tarifHoraire === null
    ? (lang === 'fr' ? 'Tarif à venir' : 'Rate coming soon')
    : (lang === 'fr' ? `${tarifHoraire} € de l'heure` : `${tarifHoraire} € per hour`);
