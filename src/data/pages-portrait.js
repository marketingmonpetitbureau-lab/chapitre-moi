// Pages data: Pilier 7 — Portrait (+ Animaux addendum)
export const PAGES_PORTRAIT = {
  '/portrait-personnalise': {
    title: 'Portrait personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites créer un portrait personnalisé unique à partir de votre photo. Aquarelle, illustration ou minimaliste. Aperçu gratuit. Imprimé en France.',
    h1: 'Portrait personnalisé',
    wash: '',
    intro: 'Un portrait personnalisé, c\'est le cadeau le plus intime qui soit. Ce n\'est pas un simple tirage photo — c\'est une interprétation artistique de la personne que vous aimez. Notre IA capture l\'essence de chaque visage et la traduit en aquarelle, illustration ou trait minimaliste. Le résultat est une œuvre unique, vérifiée par nos artistes, imprimée avec soin en France. Du portrait individuel au groupe de famille, du bébé au grand-parent, de l\'humain au compagnon à quatre pattes — chaque portrait raconte une histoire.',
    secondaryKws: ['portrait photo personnalisé', 'portrait artistique personnalisé', 'portrait sur mesure', 'portrait par IA'],
    faq: [
      { q: 'Le portrait sera-t-il fidèle à la photo ?', a: 'Oui, notre IA est entraînée pour capturer les traits distinctifs de chaque visage. Et nos artistes vérifient chaque portrait avant envoi pour garantir la ressemblance. Si le résultat ne vous convient pas, nous le retouchons gratuitement.' },
      { q: 'Quelle différence entre les 3 styles ?', a: 'L\'aquarelle offre un rendu doux et poétique avec des touches de couleur visibles. L\'illustration propose un style moderne et expressif avec des lignes franches. Le minimaliste capture l\'essence en quelques traits épurés, très élégant.' },
      { q: 'Puis-je faire un portrait d\'animal ?', a: 'Absolument ! Chiens, chats, et tous les compagnons à quatre pattes sont les bienvenus. Aucun supplément animal chez JeLuiOffre, contrairement à d\'autres services.' },
    ],
  },

  '/portrait-aquarelle': {
    title: 'Portrait aquarelle — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait aquarelle à partir de votre photo. Rendu doux et poétique. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Portrait aquarelle',
    wash: '',
    pillar: '/portrait-personnalise',
    intro: 'L\'aquarelle, c\'est l\'art de la délicatesse. Notre portrait aquarelle transforme votre photo en une composition de couleurs fondues et de touches de peinture visibles — comme si un artiste avait posé ses pinceaux sur la toile spécialement pour vous. Les carnations prennent une douceur de rêve, les regards gagnent en profondeur, et chaque détail devient poésie. C\'est le style le plus choisi pour les cadeaux émotionnels : naissances, anniversaires de mariage, hommages. Et c\'est notre signature chez JeLuiOffre.',
    secondaryKws: ['portrait aquarelle personnalisé', 'aquarelle photo', 'portrait peinture aquarelle', 'transformer photo en aquarelle'],
  },

  // ═══ ANIMAUX (Addendum) ═══
  '/portrait-animal-personnalise': {
    title: 'Portrait animal personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait personnalisé de votre animal. Chien, chat ou tout compagnon. Aucun supplément animal. Aperçu gratuit. Imprimé en France.',
    h1: 'Portrait animal personnalisé',
    wash: 'ocre',
    pillar: '/portrait-personnalise',
    isAnimalHub: true,
    intro: 'Ils ne parlent pas, mais ils disent tout avec leurs yeux. Votre chien, votre chat, votre compagnon à plumes ou à écailles — ils méritent un portrait digne de leur place dans votre vie. Chez JeLuiOffre, chaque portrait animal est créé à partir de votre photo par notre IA artistique, qui capture fidèlement le pelage, les couleurs et les marques distinctives de votre animal. Aquarelle pour la douceur, illustration pour le caractère, minimaliste pour l\'élégance. Et contrairement à d\'autres services, nous ne facturons aucun supplément animal — votre compagnon mérite le même tarif que les humains.',
    secondaryKws: ['portrait chien personnalisé', 'portrait chat personnalisé', 'tableau animal personnalisé', 'portrait pet personnalisé'],
    faq: [
      { q: 'Quelle photo de mon animal dois-je envoyer ?', a: 'Une photo nette, de face ou de trois-quarts, avec une bonne lumière naturelle. Évitez les photos floues ou avec des ombres fortes sur le museau. Les photos en extérieur fonctionnent souvent très bien.' },
      { q: 'Puis-je mettre plusieurs animaux sur un même portrait ?', a: 'Oui, envoyez une photo de vos animaux ensemble ou des photos séparées et nous les réunirons dans une seule composition. Pas de supplément par animal.' },
      { q: 'Y a-t-il un supplément pour les portraits d\'animaux ?', a: 'Non, aucun supplément. Chez JeLuiOffre, les animaux bénéficient exactement de la même grille de prix que les humains. C\'est notre engagement.' },
      { q: 'Puis-je offrir un portrait en hommage à un animal disparu ?', a: 'Oui, et c\'est l\'un des portraits les plus émouvants que nous réalisons. Envoyez-nous la plus belle photo de votre compagnon, et nous en ferons un souvenir artistique plein de tendresse.' },
    ],
  },

  '/portrait-chien-personnalise': {
    title: 'Portrait chien personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait personnalisé de votre chien. Aquarelle, illustration ou minimaliste. Aucun supplément. Aperçu gratuit. Imprimé en France.',
    h1: 'Portrait chien personnalisé',
    wash: 'ocre',
    pillar: '/portrait-personnalise',
    parentHub: '/portrait-animal-personnalise',
    noAnimalSurcharge: true,
    intro: 'Celui qui ne vous a jamais jugé mérite bien un portrait. Votre chien — ce regard loyal, ces oreilles qui se dressent quand vous rentrez, cette truffe humide sur votre main — immortalisé en œuvre d\'art personnalisée. Notre IA capture fidèlement chaque détail de son pelage, de ses couleurs et de ses marques distinctives. L\'aquarelle adoucit ses traits en poésie, l\'illustration lui donne du caractère, le minimaliste saisit son essence en quelques traits. Offrez-le à un maître passionné ou gardez-le pour vous — dans tous les cas, c\'est le plus beau cadeau qu\'on puisse faire à un amoureux des chiens.',
    secondaryKws: ['tableau chien personnalisé', 'affiche chien personnalisé', 'portrait chien aquarelle', 'cadeau maître chien'],
    configuratorDefaults: { text1: 'ex : Caramel', text2: 'ex : 2018-2026' },
    faq: [
      { q: 'Le portrait sera-t-il fidèle à mon chien ?', a: 'Oui, notre IA est spécialement calibrée pour capturer les caractéristiques uniques de chaque race et de chaque individu : pelage, couleurs, forme des oreilles, expression. Nos artistes vérifient chaque portrait.' },
      { q: 'Puis-je faire un portrait de mon chien et de moi ?', a: 'Absolument ! Envoyez une photo de vous avec votre chien, et nous créerons un portrait de duo. C\'est l\'un de nos formats les plus populaires.' },
      { q: 'Y a-t-il un supplément pour un portrait de chien ?', a: 'Non, aucun supplément animal chez JeLuiOffre. La même grille de prix que pour les portraits humains.' },
    ],
  },

  '/portrait-chat-personnalise': {
    title: 'Portrait chat personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait personnalisé de votre chat. Aquarelle, illustration ou minimaliste. Aucun supplément. Aperçu gratuit. Imprimé en France.',
    h1: 'Portrait chat personnalisé',
    wash: 'ocre',
    pillar: '/portrait-personnalise',
    parentHub: '/portrait-animal-personnalise',
    noAnimalSurcharge: true,
    intro: 'Sa majesté mérite un portrait royal. Votre chat — ce regard souverain, ces pattes de velours, cette façon de dormir dans les positions les plus improbables — immortalisé en œuvre d\'art personnalisée. Notre IA capture la finesse de ses moustaches, l\'éclat de ses yeux et les nuances de sa robe avec une fidélité remarquable. L\'aquarelle lui donne un air de tableau de maître, l\'illustration souligne son caractère, le minimaliste en fait une icône d\'élégance. Pour vous ou pour le chat-parent de votre vie — c\'est le cadeau qui rend hommage à ces petits êtres qui règnent sur nos canapés.',
    secondaryKws: ['tableau chat personnalisé', 'affiche chat personnalisé', 'portrait de chat', 'cadeau amoureux des chats'],
    configuratorDefaults: { text1: 'ex : Moustache', text2: 'ex : un petit mot' },
    faq: [
      { q: 'Comment prendre une bonne photo de mon chat ?', a: 'Photographiez-le à la lumière naturelle, de face ou légèrement de côté. Les chats sont imprévisibles, donc prenez plusieurs photos et envoyez-nous la meilleure. Même une photo de sieste fonctionne très bien en aquarelle !' },
      { q: 'Y a-t-il un supplément pour un portrait de chat ?', a: 'Non, aucun supplément animal chez JeLuiOffre. Même tarif que pour les humains.' },
    ],
  },

  '/portrait-dessin-personnalise': {
    title: 'Portrait dessin personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites créer un portrait dessin personnalisé à partir de votre photo. Illustration moderne et expressive. Aperçu gratuit. Imprimé en France.',
    h1: 'Portrait dessin personnalisé',
    wash: '',
    pillar: '/portrait-personnalise',
    intro: 'Le portrait dessin personnalisé, c\'est votre photo réinterprétée par un regard artistique. Notre style illustration transforme vos clichés en compositions modernes et expressives — lignes franches, couleurs vibrantes, personnalité exacerbée. C\'est le portrait qui capture l\'énergie d\'une personne, pas seulement ses traits. Idéal pour les personnalités affirmées, les groupes d\'amis, ou les cadeaux décalés qui sortent de l\'ordinaire.',
    secondaryKws: ['portrait illustration personnalisé', 'portrait cartoon personnalisé', 'dessin portrait photo'],
  },

  '/portrait-pop-art-personnalise': {
    title: 'Portrait pop art personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez un portrait pop art personnalisé à partir de votre photo. Style Warhol moderne. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Portrait pop art personnalisé',
    wash: '',
    pillar: '/portrait-personnalise',
    intro: 'Vous en version Warhol. Le portrait pop art personnalisé explosé de couleurs, contrastes saturés, et attitude assumée. Notre IA transforme votre photo en composition pop art moderne qui fonctionne aussi bien comme cadeau décalé que comme pièce de décoration audacieuse. C\'est le style qui dit « la vie est trop courte pour les pastels » — et qui impressionne sur n\'importe quel mur.',
    secondaryKws: ['portrait pop art photo', 'tableau pop art personnalisé', 'portrait style Warhol'],
  },

  '/portrait-aquarelle-femme': {
    title: 'Portrait aquarelle femme — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait aquarelle de femme à partir d\'une photo. Rendu doux et émouvant. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Portrait aquarelle femme',
    wash: '',
    pillar: '/portrait-personnalise',
    intro: 'L\'aquarelle sublime les visages féminins comme aucun autre style. Les touches délicates de couleur, les fondus de pigments, la lumière qui semble venir de l\'intérieur — tout dans ce médium honore la beauté féminine. Envoyez-nous le portrait d\'une femme que vous aimez — mère, compagne, sœur, amie — et notre IA créera une aquarelle d\'une douceur remarquable, vérifiée et ajustée par nos artistes pour capturer fidèlement ses traits.',
    secondaryKws: ['portrait aquarelle femme style', 'aquarelle portrait féminin', 'cadeau portrait femme'],
  },

  '/portrait-aquarelle-couple': {
    title: 'Portrait aquarelle couple — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait aquarelle de couple à partir d\'une photo. Rendu romantique. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Portrait aquarelle couple',
    wash: '',
    pillar: '/portrait-personnalise',
    intro: 'Le portrait aquarelle de couple, c\'est votre histoire d\'amour traduite en couleurs qui fondent et se mêlent — comme vous deux. La photo de votre premier voyage, votre mariage, ou un simple selfie du dimanche matin, sublimée par des touches de peinture délicates et une lumière chaleureuse. C\'est le cadeau le plus romantique qui soit : un morceau de votre amour, figé en art, prêt à accrocher chez vous.',
    secondaryKws: ['aquarelle portrait amoureux', 'portrait couple peinture', 'cadeau couple aquarelle'],
  },

  '/portrait-minimaliste-personnalise': {
    title: 'Portrait minimaliste personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez un portrait minimaliste personnalisé. Lignes épurées, style élégant. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Portrait minimaliste personnalisé',
    wash: '',
    pillar: '/portrait-personnalise',
    intro: 'Moins, c\'est plus. Le portrait minimaliste capture l\'essence d\'un visage en quelques lignes épurées — un trait continu, une seule couleur, pas de superflu. C\'est le style le plus élégant, le plus contemporain, celui qui s\'intègre dans tous les intérieurs. Offrez-le aux esthètes, aux amoureux du design, à tous ceux qui préfèrent la suggestion à la démonstration. Notre IA distille votre photo en dessin minimaliste, vérifié par nos artistes pour garantir une ressemblance fidèle malgré l\'économie de moyens.',
    secondaryKws: ['portrait ligne continue', 'portrait one line', 'portrait minimaliste photo'],
  },
};
