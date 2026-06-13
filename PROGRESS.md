# JeLuiOffre v2 — Progress

## Build Status
- **Build**: OK (79 pages, 4.5s)
- **Branch**: `pivot-affiches`
- **Stack**: Astro SSG + Tailwind CSS + Express API

## Pages Created (79 total)

### Pillar Pages (7)
- [x] `/affiche-personnalisee` — Pilier 1 Affiches
- [x] `/poster-personnalise` — Pilier 2 Posters
- [x] `/cadeau-naissance-personnalise` — Pilier 3 Naissance
- [x] `/cadeau-mariage-personnalise` — Pilier 4 Mariage
- [x] `/cadeau-anniversaire-personnalise` — Pilier 5 Anniversaire
- [x] `/affiche-famille-personnalisee` — Pilier 6 Famille
- [x] `/portrait-personnalise` — Pilier 7 Portrait

### Product Pages N2 (59)
- [x] Pilier 1 — Affiches: 5 pages (prénom, photo, dernière minute, crémaillère, déco)
- [x] Pilier 2 — Posters: 3 pages (photo, XXL, mural)
- [x] Pilier 3 — Naissance: 9 pages (bébé, jeune maman, original, jeune papa, cadre, baptême, jeunes parents, bébé 1 an, portrait bébé, affiche naissance)
- [x] Pilier 4 — Mariage: 11 pages (couple, original, saint-valentin, témoin, fiançailles, affiche couple/mariage, invité, portrait couple, anniversaire mariage, noces d'or)
- [x] Pilier 5 — Anniversaire: 15 pages (maman, femme, carte, mamie, papi, amie, retraite, femme/homme, affiche, 30/40/50/60/70 ans)
- [x] Pilier 6 — Famille: 6 pages (cadre, tableau, portrait, fête mères/pères, grands-parents)
- [x] Pilier 7 — Portrait: 9 pages (aquarelle, animal hub, dessin, pop art, aquarelle femme/couple, minimaliste, chien, chat)

### Utility Pages (13)
- [x] `/` — Home
- [x] `/comment-ca-marche` — How it works
- [x] `/nos-3-styles` — Style comparison
- [x] `/faq` — FAQ (10 questions)
- [x] `/avis` — Customer reviews
- [x] `/livraison` — Delivery info
- [x] `/a-propos` — About
- [x] `/contact` — Contact form
- [x] `/cgv` — Terms of sale
- [x] `/mentions-legales` — Legal mentions
- [x] `/confidentialite` — Privacy policy
- [x] `/merci` — Thank you page
- [x] `/blog` — Blog placeholder

## SEO Checklist
- [x] Unique title + meta description per page
- [x] H1 per page
- [x] BreadcrumbList schema (all pages)
- [x] Product schema with AggregateOffer (product pages)
- [x] FAQPage schema (pages with FAQ)
- [x] Organization + WebSite schema (home)
- [x] Canonical URLs (clean, no .html)
- [x] Sitemap XML (79 URLs)
- [x] robots.txt
- [x] OG + Twitter meta tags
- [x] Maillage interne (cross-links, pillar > children, breadcrumbs)

## Design System
- [x] Fonts: Fraunces (display), Karla (body), Caveat (handwritten)
- [x] Colors: framboise #A93358, paper/encre/muted, 4 wash colors
- [x] Components: btn-primary/secondary/ghost, card, accordion, breadcrumb
- [x] Responsive: mobile-first, lg breakpoint for product layout

## Animal Addendum
- [x] `/portrait-animal-personnalise` promoted to mini-hub
- [x] `/portrait-chien-personnalise` — full product page
- [x] `/portrait-chat-personnalise` — full product page
- [x] "Aucun supplément animal" badge
- [x] Animal variant prompts in styles.js
- [x] Navigation + footer + home integration

## TODO
- [ ] Replace SVG placeholders with real generated images
- [ ] Wire up kie.ai API configurator (client-side JS)
- [ ] Connect order form to backend (Supabase/Formspree)
- [ ] Add real customer testimonial photos
- [ ] Performance pass (image optimization, font subsetting)
- [ ] Google Analytics / Search Console setup
