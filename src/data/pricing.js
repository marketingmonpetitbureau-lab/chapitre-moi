// Grille de prix JeLuiOffre — constante globale
export const PRICING = {
  digital: { label: 'Digitale (HD)', price: 19.95, oldPrice: 24.95 },
  poster: [
    { size: 'A4 (21×29,7 cm)', price: 29.95, oldPrice: 37.95 },
    { size: 'A3 (29,7×42 cm)', price: 39.95, oldPrice: 49.95 },
    { size: '50×70 cm', price: 49.95, oldPrice: 62.95 },
  ],
  toile: [
    { size: '30×20 cm', price: 44.95, oldPrice: 56.95 },
    { size: '60×40 cm', price: 59.95, oldPrice: 74.95 },
    { size: '75×50 cm', price: 79.95, oldPrice: 99.95 },
    { size: '90×60 cm', price: 89.95, oldPrice: 112.95 },
  ],
  extras: {
    cadreBois: { label: 'Cadre bois naturel', price: 24.95 },
    cadreAlu: { label: 'Cadre aluminium noir', price: 24.95 },
    sansCadre: { label: 'Sans cadre', price: 0 },
    livraisonExpress: { label: 'Livraison express', price: 9.95 },
  },
  carteDigitale: { label: 'Carte digitale', price: 9.95, oldPrice: 14.95 },
};

export const REASSURANCE = [
  { icon: 'clock', label: 'Aperçu 24h', desc: 'Recevez votre œuvre sous 24h' },
  { icon: 'france', label: 'Imprimé en France', desc: 'Qualité musée, papier 200g' },
  { icon: 'resize', label: 'Formats A4 → 90×60', desc: 'Du bureau au salon' },
  { icon: 'truck', label: 'Livraison 5-9 j', desc: 'Soigneusement emballé' },
];

export function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + ' €';
}

export function getOldPrice(price) {
  return Math.ceil(price / 0.8 * 100) / 100;
}
