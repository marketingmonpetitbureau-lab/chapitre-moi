// Styles de génération IA — prompts maîtres [À AFFINER]
export const GENERATION_STYLES = [
  {
    id: 'aquarelle',
    name: 'Aquarelle',
    description: 'Un rendu doux et poétique, touches de peinture visibles, couleurs fondues',
    prompt: '[À AFFINER] Watercolor portrait painting of the person in the photo, soft delicate brushstrokes, visible paper texture, gentle color washes blending naturally, artistic splashes at edges, warm natural palette, museum quality fine art, white background, high resolution for printing, faithful likeness to the original photo, elegant and emotional style',
  },
  {
    id: 'cartoon',
    name: 'Illustration',
    description: 'Un style illustré moderne et expressif, lignes franches, couleurs vives',
    prompt: '[À AFFINER] Modern illustrated portrait of the person in the photo, clean bold outlines, vibrant flat colors with subtle shading, expressive features capturing personality, contemporary editorial illustration style, white clean background, high resolution for printing, faithful likeness, warm and joyful mood',
  },
  {
    id: 'minimaliste',
    name: 'Minimaliste',
    description: 'Des lignes épurées en une seule couleur, l\'essence du portrait en quelques traits',
    prompt: '[À AFFINER] Minimalist single-line portrait drawing of the person in the photo, continuous elegant line art, one single dark ink color on pure white background, capturing the essence with minimal strokes, refined and sophisticated aesthetic, high resolution for printing, faithful likeness, modern gallery art style',
  },
];

// Variantes animal — utilisées quand le configurateur détecte une page animal
export const ANIMAL_PROMPT_VARIANTS = {
  aquarelle: 'Watercolor portrait painting of the pet animal in the photo, soft delicate brushstrokes, visible paper texture, gentle color washes blending naturally, artistic splashes at edges, warm natural palette, capturing the animal personality and expression, museum quality fine art, white background, high resolution for printing, faithful likeness to the original photo, elegant and emotional style',
  cartoon: 'Modern illustrated portrait of the pet animal in the photo, clean bold outlines, vibrant flat colors with subtle shading, expressive features capturing the animal personality, contemporary editorial illustration style, playful and warm mood, white clean background, high resolution for printing, faithful likeness',
  minimaliste: 'Minimalist single-line portrait drawing of the pet animal in the photo, continuous elegant line art, one single dark ink color on pure white background, capturing the essence of the animal with minimal strokes, refined and sophisticated aesthetic, high resolution for printing, faithful likeness, modern gallery art style',
};

export const ORIENTATION = [
  { id: 'portrait', label: 'Portrait', ratio: '3:4' },
  { id: 'paysage', label: 'Paysage', ratio: '4:3' },
];
