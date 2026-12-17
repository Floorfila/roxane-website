// Tarifs d'Eterna (Valentin, 17/12/2026) : à l'heure, non dégressif, le même pour une séance couple,
// famille ou portrait. En studio, la location du studio est comprise dans le tarif.
export const tarifHoraire = 150;
export const tarifStudio = 230;
export const photosParHeure = 20;
export const delaiSemaines = 3;
export const kmOfferts = 40;
export const prixKm = 0.6;

export const prixHeure = (lang: 'fr' | 'en') =>
  lang === 'fr' ? `${tarifHoraire} € de l'heure` : `${tarifHoraire} € per hour`;
