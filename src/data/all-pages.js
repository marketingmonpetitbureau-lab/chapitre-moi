// Merged page data from all pillar files
import { PAGES } from './pages.js';
import { PAGES_MARIAGE } from './pages-mariage.js';
import { PAGES_ANNIVERSAIRE } from './pages-anniversaire.js';
import { PAGES_FAMILLE } from './pages-famille.js';
import { PAGES_PORTRAIT } from './pages-portrait.js';

export const ALL_PAGES = {
  ...PAGES,
  ...PAGES_MARIAGE,
  ...PAGES_ANNIVERSAIRE,
  ...PAGES_FAMILLE,
  ...PAGES_PORTRAIT,
};

export function getPageData(slug) {
  return ALL_PAGES[slug] || null;
}

export function getPagesByPillar(pillarSlug) {
  return Object.entries(ALL_PAGES)
    .filter(([, data]) => data.pillar === pillarSlug)
    .map(([slug, data]) => ({ slug, ...data }));
}

export function getAllProductSlugs() {
  return Object.keys(ALL_PAGES).filter(s => s !== '/');
}

// Count pages
const count = Object.keys(ALL_PAGES).length;
export const PAGE_COUNT = count;
