// Les shootings montrés sur le site : une carte sur l'accueil, une page galerie derrière
// (/galeries/<slug>/ et /en/galleries/<slug>/). Dans l'ordre d'affichage.
// Photos : src/assets/galeries/<slug>/01.jpg, 02.jpg… (versions web, 1800 px de haut, sans métadonnées).
// couverture = numéro de la photo de la carte.
import type { ImageMetadata } from 'astro';

export type Categorie = 'couple' | 'famille' | 'portrait';

export const categories: Record<Categorie, { fr: string; en: string }> = {
  couple: { fr: 'Couple', en: 'Couple' },
  famille: { fr: 'Famille', en: 'Family' },
  portrait: { fr: 'Portrait', en: 'Portrait' },
};

const liste: { slug: string; nom: string; categorie: Categorie; couverture: number }[] = [
  { slug: 'amanda-leo', nom: 'Amanda & Léo', categorie: 'couple', couverture: 2 },
  { slug: 'naomi', nom: 'Naomi', categorie: 'portrait', couverture: 4 },
  { slug: 'chloe-yann', nom: 'Chloé & Yann', categorie: 'couple', couverture: 3 },
  { slug: 'noemie', nom: 'Noémie', categorie: 'portrait', couverture: 6 },
  { slug: 'romane-hugo', nom: 'Romane & Hugo', categorie: 'couple', couverture: 10 },
  { slug: 'alessia-tommy', nom: 'Alessia & Tommy', categorie: 'couple', couverture: 8 },
  { slug: 'alessia', nom: 'Alessia', categorie: 'portrait', couverture: 9 },
];

const fichiers = import.meta.glob<{ default: ImageMetadata }>('../assets/galeries/*/*.jpg', { eager: true });

export const galeries = liste.map((g) => {
  const photos = Object.keys(fichiers)
    .filter((k) => k.includes(`/galeries/${g.slug}/`))
    .sort()
    .map((k) => fichiers[k].default);
  return { ...g, photos, cover: photos[g.couverture - 1] };
});

export type Galerie = (typeof galeries)[number];

// Photos du haut de l'accueil : la première est la seule affichée sur téléphone (au centre sur ordinateur).
const photo = (slug: string, n: number) => galeries.find((g) => g.slug === slug)!.photos[n - 1];
export const heroPhotos = [photo('amanda-leo', 6), photo('chloe-yann', 8), photo('naomi', 2)];
