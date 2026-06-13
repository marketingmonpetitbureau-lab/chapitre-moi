// All page metadata: SEO, content, configuration
// Each page has: slug, title, metaDesc, h1, wash, pillar, intro, secondaryKws, faq

export const PAGES = {
  // ═══════════════════════════════════════════════════════════════
  // HOME
  // ═══════════════════════════════════════════════════════════════
  '/': {
    title: 'Affiche personnalisée photo — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Transformez vos photos en œuvres d\'art personnalisées : aquarelle, illustration ou minimaliste. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Vos plus beaux moments, transformés en œuvres d\'art',
    wash: '',
  },

  // ═══════════════════════════════════════════════════════════════
  // PILIER 1 — AFFICHE
  // ═══════════════════════════════════════════════════════════════
  '/affiche-personnalisee': {
    title: 'Affiche personnalisée — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez une affiche personnalisée unique à partir de vos photos. Style aquarelle, illustration ou minimaliste. Aperçu offert, imprimé en France.',
    h1: 'Affiche personnalisée',
    wash: '',
    intro: 'Offrez bien plus qu\'une simple décoration murale. Chez JeLuiOffre, chaque affiche personnalisée naît d\'une photo qui vous est chère — un sourire volé, un regard complice, un instant que vous ne voulez jamais oublier. Notre intelligence artificielle transforme ce moment en une véritable œuvre d\'art, dans le style de votre choix : aquarelle délicate, illustration moderne ou trait minimaliste. Chaque création est ensuite vérifiée et ajustée par nos artistes avant impression sur papier premium 200g en France. Le résultat ? Un cadeau qui fait monter les larmes, ou un tableau qui raconte votre histoire sur vos murs.',
    secondaryKws: ['affiche photo personnalisée', 'poster personnalisé', 'cadeau photo personnalisé', 'affiche murale personnalisée'],
    faq: [
      { q: 'Combien de temps faut-il pour recevoir mon affiche personnalisée ?', a: 'Vous recevez un aperçu numérique sous 24h. Après validation, l\'impression et la livraison prennent 5 à 9 jours ouvrés.' },
      { q: 'Quelle qualité de photo dois-je envoyer ?', a: 'Une photo nette, bien éclairée, avec les visages clairement visibles. La plupart des photos de smartphone récent conviennent parfaitement.' },
      { q: 'Puis-je ajouter du texte sur mon affiche ?', a: 'Oui, vous pouvez ajouter des prénoms, une date ou un petit mot. Nous proposons deux emplacements et plusieurs styles de typographie.' },
      { q: 'L\'affiche est-elle vraiment créée par une IA ?', a: 'Oui, nous utilisons une IA artistique de dernière génération. Mais chaque œuvre est ensuite vérifiée et ajustée à la main par nos experts pour garantir un résultat fidèle et émouvant.' },
    ],
  },

  '/affiche-personnalisee-prenom': {
    title: 'Affiche prénom personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez une affiche personnalisée avec le prénom de votre choix. Idéale pour une chambre d\'enfant ou un cadeau de naissance. Aperçu offert.',
    h1: 'Affiche prénom personnalisé',
    wash: '',
    pillar: '/affiche-personnalisee',
    intro: 'Le prénom, c\'est le premier cadeau qu\'on fait à un enfant. Imaginez-le sublimé en œuvre d\'art, affiché fièrement dans sa chambre. Nos affiches prénom personnalisées transforment ces quelques lettres en une composition artistique unique — aquarelle florale, illustration ludique ou dessin minimaliste. Ajoutez la date de naissance, le poids, et vous obtenez le cadeau de naissance parfait. Chaque création est vérifiée par nos artistes avant impression sur papier premium en France.',
    secondaryKws: ['affiche prénom bébé', 'affiche prénom chambre enfant', 'poster prénom personnalisé'],
    faq: [
      { q: 'Puis-je choisir les couleurs de l\'affiche prénom ?', a: 'Le style artistique détermine la palette. L\'aquarelle offre des tons doux et pastels, l\'illustration des couleurs plus vives, le minimaliste un trait élégant sur fond clair.' },
      { q: 'C\'est adapté pour un cadeau de naissance ?', a: 'C\'est même l\'un de nos cadeaux de naissance les plus offerts. Ajoutez la date, le poids et la taille pour un souvenir complet.' },
    ],
  },

  '/cadeau-personnalise-photo': {
    title: 'Cadeau personnalisé photo — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Transformez votre plus belle photo en cadeau personnalisé unique. Poster, toile ou digital. Aperçu gratuit en 24h, imprimé en France.',
    h1: 'Cadeau personnalisé photo',
    wash: '',
    pillar: '/affiche-personnalisee',
    intro: 'Trouver le cadeau parfait, c\'est trouver celui qui dit « j\'ai pensé à toi ». Un cadeau personnalisé photo va encore plus loin : il capture un moment partagé et le transforme en œuvre d\'art. Envoyez-nous la photo qui vous fait sourire — un fou rire entre amis, le regard de votre moitié, le premier câlin de bébé — et notre IA artistique la sublime dans le style de votre choix. Aquarelle, illustration ou minimaliste : chaque rendu est unique, vérifié par un artiste, et imprimé avec soin en France.',
    secondaryKws: ['photo personnalisable', 'cadeau photo original', 'transformer photo en cadeau'],
    faq: [
      { q: 'Quels formats sont disponibles pour un cadeau photo ?', a: 'Trois supports : digital (à recevoir par email), poster papier premium (A4 à 50×70 cm), et toile canvas (30×20 à 90×60 cm). La version digitale est offerte avec tout support physique.' },
    ],
  },

  '/cadeau-derniere-minute': {
    title: 'Cadeau dernière minute — livré en 24h par email | JeLuiOffre',
    metaDesc: 'Besoin d\'un cadeau de dernière minute ? Recevez une œuvre d\'art personnalisée par email en 24h. À partir de 19,95 €. Original et émouvant.',
    h1: 'Cadeau dernière minute',
    wash: '',
    pillar: '/affiche-personnalisee',
    intro: 'L\'anniversaire, c\'est demain. Le dîner, c\'est ce soir. Et vous n\'avez toujours pas de cadeau. Respirez. Chez JeLuiOffre, votre cadeau de dernière minute est prêt en 24h — livré directement par email en haute définition, prêt à imprimer ou à offrir sur tablette. Envoyez-nous une photo, choisissez votre style artistique, et notre IA transforme ce moment en une œuvre d\'art personnalisée. Pas de livraison à attendre, pas de stress. Et si vous voulez le support physique aussi ? On l\'imprime et on l\'expédie en parallèle.',
    secondaryKws: ['cadeau fait main dernière minute', 'cadeau urgent original', 'cadeau digital personnalisé', 'cadeau rapide à offrir'],
    faq: [
      { q: 'En combien de temps reçois-je le cadeau digital ?', a: 'Votre œuvre personnalisée est envoyée par email sous 24h, souvent bien plus vite. C\'est le cadeau de dernière minute idéal.' },
      { q: 'Le cadeau digital est-il en bonne qualité ?', a: 'Oui, vous recevez un fichier HD prêt à imprimer en A3. Parfait pour offrir sur tablette ou faire imprimer chez un imprimeur local.' },
    ],
  },

  '/cadeau-cremaillere-personnalise': {
    title: 'Cadeau crémaillère personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Offrez un cadeau de crémaillère original et personnalisé. Affiche ou portrait unique à partir d\'une photo. Aperçu gratuit, imprimé en France.',
    h1: 'Cadeau crémaillère personnalisé',
    wash: '',
    pillar: '/affiche-personnalisee',
    intro: 'Un nouveau chez-soi mérite plus qu\'une bouteille de vin. Un cadeau de crémaillère personnalisé, c\'est le premier souvenir accroché aux murs du nouvel appartement. Envoyez-nous une photo du couple, de la famille ou même de la façade de leur nouveau logement, et notre IA la transforme en œuvre d\'art unique. Style aquarelle pour une ambiance douce, illustration pour un intérieur moderne, ou trait minimaliste pour les épurés. C\'est le cadeau qui dit « bienvenue chez vous » avec élégance.',
    secondaryKws: ['cadeau crémaillère original', 'cadeau pendaison crémaillère', 'idée cadeau crémaillère'],
    faq: [
      { q: 'Quel style choisir pour un cadeau de crémaillère ?', a: 'Le style minimaliste est idéal pour s\'intégrer à tout intérieur. L\'aquarelle apporte douceur et chaleur. L\'illustration convient aux intérieurs colorés et modernes.' },
    ],
  },

  '/affiche-deco-personnalisee': {
    title: 'Affiche déco personnalisée — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez une affiche déco personnalisée pour votre intérieur. Transformez vos photos en art mural unique. Aperçu gratuit, imprimé en France.',
    h1: 'Affiche déco personnalisée',
    wash: '',
    pillar: '/affiche-personnalisee',
    intro: 'Votre décoration murale devrait raconter votre histoire, pas celle d\'un catalogue. Nos affiches déco personnalisées transforment vos photos préférées en véritables pièces de décoration artistique. Que ce soit un paysage de vacances sublimé en aquarelle, un portrait de famille en illustration moderne, ou votre animal de compagnie en trait minimaliste — chaque affiche est créée sur mesure, vérifiée par nos artistes et imprimée sur papier premium en France. Du salon à la chambre, faites de vos murs le reflet de votre vie.',
    secondaryKws: ['affiche déco murale personnalisée', 'décoration murale photo personnalisée', 'poster déco personnalisé'],
    faq: [
      { q: 'Quelles tailles sont adaptées à la décoration murale ?', a: 'Pour un impact visuel fort, nous recommandons le format 50×70 cm (au-dessus d\'un canapé) ou la toile 60×40 cm. Le A3 est parfait pour une composition de plusieurs cadres.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // PILIER 2 — POSTER
  // ═══════════════════════════════════════════════════════════════
  '/poster-personnalise': {
    title: 'Poster personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez un poster personnalisé à partir de vos photos. Qualité musée, papier premium 200g. Formats A4 à 50×70 cm. Aperçu gratuit, imprimé en France.',
    h1: 'Poster personnalisé',
    wash: '',
    intro: 'Un poster personnalisé, c\'est une fenêtre ouverte sur vos plus beaux moments. Chez JeLuiOffre, nous transformons vos photos en posters artistiques uniques grâce à notre IA créative. Choisissez le style qui vous ressemble — aquarelle romantique, illustration contemporaine ou dessin minimaliste — et recevez un aperçu gratuit sous 24h. Imprimés en France sur papier premium 200g qualité musée, nos posters offrent des couleurs éclatantes et une durabilité exceptionnelle. Du format A4 pour un coin bureau au grand format 50×70 cm pour votre salon, trouvez la taille parfaite pour votre espace.',
    secondaryKws: ['poster photo personnalisé', 'poster sur mesure', 'impression poster personnalisé', 'poster mural personnalisé'],
    faq: [
      { q: 'Quel papier utilisez-vous pour les posters ?', a: 'Nos posters sont imprimés sur papier premium 200g, avec un rendu mat satiné qualité musée. Les couleurs sont éclatantes et résistent dans le temps.' },
      { q: 'Puis-je ajouter un cadre à mon poster ?', a: 'Oui, nous proposons un cadre aluminium noir ou un cadre bois naturel en option (+24,95 €). Votre poster arrive prêt à accrocher.' },
      { q: 'Quelle taille choisir pour mon poster ?', a: 'Le A4 convient pour un bureau ou une étagère. Le A3 est idéal pour une chambre. Le 50×70 cm est parfait au-dessus d\'un canapé ou d\'un lit.' },
    ],
  },

  '/poster-personnalise-photo': {
    title: 'Poster photo personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Transformez votre photo en poster artistique personnalisé. Style aquarelle, illustration ou minimaliste. Aperçu gratuit, imprimé en France.',
    h1: 'Poster photo personnalisé',
    wash: '',
    pillar: '/poster-personnalise',
    intro: 'Votre plus belle photo mérite mieux qu\'un écran de téléphone. Notre poster photo personnalisé la transforme en œuvre d\'art grand format, prête à sublimer votre intérieur. Envoyez votre photo préférée, choisissez parmi nos trois styles artistiques, et laissez notre IA créer quelque chose d\'unique. Chaque poster est vérifié par nos artistes et imprimé en France sur papier premium 200g. C\'est la photo personnalisable qui devient une pièce de décoration à part entière.',
    secondaryKws: ['photo personnalisable', 'poster photo grand format', 'impression photo poster artistique'],
    faq: [
      { q: 'Ma photo de smartphone est-elle suffisante ?', a: 'Oui, les smartphones récents prennent des photos en qualité suffisante. L\'essentiel est que la photo soit nette, bien éclairée, et que les visages soient clairement visibles.' },
    ],
  },

  '/poster-personnalise-xxl': {
    title: 'Poster personnalisé XXL — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez un poster personnalisé grand format XXL. Toile canvas jusqu\'à 90×60 cm. Aperçu gratuit en 24h, imprimé en France avec soin.',
    h1: 'Poster personnalisé XXL',
    wash: '',
    pillar: '/poster-personnalise',
    intro: 'Certains moments méritent de prendre toute la place. Notre poster personnalisé XXL donne à vos photos la dimension qu\'elles méritent — jusqu\'à 90×60 cm sur toile canvas tendue sur châssis. L\'effet est saisissant : une véritable œuvre d\'art qui attire tous les regards et suscite l\'émotion à chaque passage. Idéal pour un salon, une entrée ou offrir un cadeau qui fait vraiment son effet.',
    secondaryKws: ['poster grand format personnalisé', 'toile photo XXL', 'impression grand format personnalisé'],
    faq: [
      { q: 'Le format XXL convient-il à toutes les photos ?', a: 'Pour un rendu optimal en grand format, nous recommandons une photo de bonne qualité (minimum 2 Mo). Notre équipe vérifie chaque commande et vous alerte si la résolution est insuffisante.' },
    ],
  },

  '/poster-mural-personnalise': {
    title: 'Poster mural personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez un poster mural personnalisé unique. Transformez vos photos en décoration murale artistique. Aperçu gratuit, imprimé en France.',
    h1: 'Poster mural personnalisé',
    wash: '',
    pillar: '/poster-personnalise',
    intro: 'Un mur blanc, c\'est une toile vierge qui attend votre histoire. Notre poster mural personnalisé transforme vos photos en pièces de décoration artistiques qui donnent du caractère à n\'importe quelle pièce. Du petit format A4 pour créer une galerie murale à la toile XXL qui devient le point focal de votre salon — chaque création est unique, artistique et profondément personnelle.',
    secondaryKws: ['poster mural photo', 'décoration murale personnalisée poster', 'art mural personnalisé'],
    faq: [
      { q: 'Comment accrocher mon poster mural ?', a: 'Les posters papier se glissent dans un cadre (nous en proposons). Les toiles canvas arrivent montées sur châssis, prêtes à accrocher avec un simple clou.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // PILIER 3 — NAISSANCE
  // ═══════════════════════════════════════════════════════════════
  '/cadeau-naissance-personnalise': {
    title: 'Cadeau naissance personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Offrez un cadeau de naissance personnalisé unique. Portrait bébé, affiche prénom, cadre souvenir. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Cadeau naissance personnalisé',
    wash: 'rose',
    intro: 'L\'arrivée d\'un bébé bouleverse tout — et mérite un cadeau à la hauteur de l\'événement. Nos cadeaux de naissance personnalisés capturent la magie de ces premiers instants : le portrait du nouveau-né sublimé en aquarelle, une affiche prénom décorée pour sa chambre, ou un cadre souvenir avec sa date de naissance et ses mensurations. Chaque création est unique, réalisée à partir de vos photos par notre IA artistique et vérifiée par nos artistes. C\'est le cadeau qui fera pleurer de joie les jeunes parents — et qui trouvera sa place sur les murs de la chambre de bébé pour les années à venir.',
    secondaryKws: ['cadeau naissance original', 'cadeau bébé personnalisé', 'cadeau de naissance unique', 'idée cadeau naissance'],
    faq: [
      { q: 'À partir de quel âge peut-on faire un portrait bébé ?', a: 'Dès la naissance ! Les photos des premiers jours donnent des portraits particulièrement émouvants. Les photos de grossesse (ventre) fonctionnent aussi très bien en aquarelle.' },
      { q: 'Puis-je offrir un cadeau de naissance si je n\'ai pas encore de photo du bébé ?', a: 'Oui, offrez une carte cadeau digitale ou commandez l\'affiche prénom avec la date de naissance. Les parents pourront ensuite nous envoyer la photo pour le portrait.' },
      { q: 'C\'est un cadeau adapté pour un baby shower ?', a: 'Absolument. L\'affiche prénom ou le portrait en illustration sont parfaits pour un baby shower. Choisissez le format digital pour l\'offrir immédiatement.' },
    ],
  },

  '/cadeau-bebe-personnalise': {
    title: 'Cadeau bébé personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Offrez un cadeau bébé personnalisé unique : portrait, affiche ou cadre. Créé à partir d\'une photo. Aperçu gratuit. Imprimé en France.',
    h1: 'Cadeau bébé personnalisé',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Les premiers sourires, les petites mains, ce regard curieux qui découvre le monde. Un cadeau bébé personnalisé immortalise ces instants fugaces en une œuvre d\'art que les parents garderont précieusement. Envoyez-nous la plus belle photo de bébé, et notre IA la transforme en aquarelle tendre, illustration joyeuse ou portrait minimaliste. C\'est bien plus qu\'un objet de décoration : c\'est un trésor familial.',
    secondaryKws: ['cadeau personnalisé bébé 1 an', 'cadeau bébé original', 'portrait bébé personnalisé'],
  },

  '/cadeau-jeune-maman': {
    title: 'Cadeau jeune maman — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Trouvez le cadeau parfait pour une jeune maman. Portrait personnalisé maman-bébé ou affiche souvenir. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Cadeau jeune maman',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Tout le monde pense au bébé. Mais la jeune maman, elle, a aussi besoin de se sentir spéciale. Un cadeau pour jeune maman doit parler à son cœur : le portrait de son premier câlin avec bébé, sublimé en aquarelle douce, ou une affiche « Maman depuis le [date] » qui célèbre ce nouveau chapitre de sa vie. C\'est le cadeau de naissance qui pense à ELLE — et qui lui rappellera chaque jour que ce moment était magique.',
    secondaryKws: ['cadeau naissance maman', 'idée cadeau jeune maman', 'cadeau pour nouvelle maman', 'cadeau maman après accouchement'],
  },

  '/cadeau-naissance-original': {
    title: 'Cadeau naissance original — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Envie d\'un cadeau de naissance vraiment original ? Portrait artistique du bébé, créé par IA à partir d\'une photo. Aperçu gratuit. Imprimé en France.',
    h1: 'Cadeau naissance original',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Exit le énième body taille 3 mois. Un cadeau de naissance original marque les esprits et se garde toute une vie. Notre portrait bébé personnalisé transforme la première photo du nouveau-né en œuvre d\'art unique — aquarelle, illustration ou minimaliste. C\'est le cadeau qui surprend les parents, qui décore la chambre du bébé, et qui finit souvent encadré dans le salon. Original, émouvant, inoubliable.',
    secondaryKws: ['cadeau naissance unique', 'cadeau de naissance qui change', 'idée cadeau naissance originale'],
  },

  '/cadeau-jeune-papa': {
    title: 'Cadeau jeune papa — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Offrez un cadeau personnalisé à un jeune papa. Portrait père-bébé en aquarelle ou illustration. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Cadeau jeune papa',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Le jour où un homme devient père, tout change. Immortalisez ce moment avec un cadeau qui parle au cœur du jeune papa : le portrait de ses premières heures avec bébé, transformé en œuvre d\'art par notre IA. Ce premier peau-à-peau, ce regard émerveillé, cette main minuscule qui agrippe son doigt — sublimés en aquarelle, illustration ou trait minimaliste. Un cadeau qui trônera fièrement sur son bureau ou dans la chambre de bébé.',
    secondaryKws: ['cadeau papa naissance', 'cadeau pour nouveau papa', 'cadeau personnalisé père'],
  },

  '/cadre-naissance-personnalise': {
    title: 'Cadre naissance personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez un cadre de naissance personnalisé avec photo, prénom et mensurations. Aperçu gratuit en 24h. Imprimé et encadré en France.',
    h1: 'Cadre naissance personnalisé',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Un cadre de naissance personnalisé, c\'est la carte d\'identité artistique du nouveau-né. Le portrait de bébé, son prénom, sa date de naissance, son poids, sa taille — tout est réuni dans une composition élégante, prête à accrocher. Choisissez le style aquarelle pour une douceur pastel, illustration pour des couleurs joyeuses, ou minimaliste pour un rendu épuré. Ajoutez un cadre bois naturel ou aluminium noir, et le cadeau est complet.',
    secondaryKws: ['cadre photo naissance personnalisé', 'cadre prénom bébé', 'cadre souvenir naissance'],
  },

  '/cadeau-bapteme-personnalise': {
    title: 'Cadeau baptême personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Offrez un cadeau de baptême personnalisé unique. Portrait ou affiche souvenir du filleul. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Cadeau baptême personnalisé',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Le baptême est un moment sacré, et le cadeau du parrain ou de la marraine doit être à la hauteur. Notre cadeau de baptême personnalisé transforme la plus belle photo du filleul ou de la filleule en œuvre d\'art unique. Ajoutez le prénom, la date du baptême, et offrez un souvenir qui traversera les années. De l\'aquarelle douce au trait minimaliste, chaque style raconte cette journée de manière différente.',
    secondaryKws: ['cadeau baptême original', 'cadeau parrain marraine', 'cadeau baptême garçon', 'cadeau baptême fille'],
  },

  '/cadeau-jeunes-parents': {
    title: 'Cadeau jeunes parents — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Trouvez le cadeau idéal pour des jeunes parents. Portrait famille personnalisé à partir d\'une photo. Aperçu gratuit. Imprimé en France.',
    h1: 'Cadeau jeunes parents',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Les jeunes parents vivent les semaines les plus intenses de leur vie. Offrez-leur un moment de douceur avec un cadeau qui célèbre leur nouvelle famille. Le portrait de famille personnalisé — papa, maman et bébé — transformé en aquarelle tendre ou en illustration joyeuse. C\'est le cadeau qui les fera s\'arrêter, sourire, et peut-être verser une petite larme. Et qui décorera leur salon pendant des années.',
    secondaryKws: ['cadeau pour jeunes parents', 'idée cadeau nouveaux parents', 'cadeau naissance pour les parents'],
  },

  '/cadeau-bebe-1-an': {
    title: 'Cadeau bébé 1 an personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Offrez un cadeau personnalisé pour le premier anniversaire de bébé. Portrait artistique à partir d\'une photo. Aperçu gratuit. Imprimé en France.',
    h1: 'Cadeau personnalisé bébé 1 an',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Le premier anniversaire, c\'est la fête de toutes les premières fois — premier sourire, premiers pas, premier mot. Immortalisez cette année extraordinaire avec un portrait du petit bout, transformé en œuvre d\'art personnalisée. L\'aquarelle capture la douceur de ses traits, l\'illustration lui donne un air espiègle, le minimaliste saisit l\'essence de sa personnalité naissante. C\'est le cadeau qui dit « ta première année était magique ».',
    secondaryKws: ['cadeau premier anniversaire bébé', 'idée cadeau 1 an', 'cadeau bébé 12 mois personnalisé'],
  },

  '/portrait-bebe-personnalise': {
    title: 'Portrait bébé personnalisé — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Faites réaliser un portrait de bébé personnalisé à partir d\'une photo. Style aquarelle, illustration ou minimaliste. Aperçu gratuit. Imprimé en France.',
    h1: 'Portrait bébé personnalisé',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'Les bébés changent si vite. Un portrait bébé personnalisé fige cet instant de grâce pour l\'éternité. Envoyez-nous votre photo préférée — ces joues rondes, ce regard émerveillé, ce petit nez — et notre IA artistique la transforme en portrait d\'art. L\'aquarelle apporte une douceur de rêve, l\'illustration une touche de peps, le trait minimaliste une élégance intemporelle. Chaque œuvre est vérifiée par nos artistes pour capturer fidèlement les traits du bébé.',
    secondaryKws: ['portrait nouveau-né', 'tableau bébé personnalisé', 'portrait artistique bébé'],
  },

  '/affiche-naissance-personnalisee': {
    title: 'Affiche naissance personnalisée — aperçu gratuit en 24h | JeLuiOffre',
    metaDesc: 'Créez une affiche de naissance personnalisée avec prénom, date et photo de bébé. Aperçu gratuit en 24h. Imprimé en France.',
    h1: 'Affiche naissance personnalisée',
    wash: 'rose',
    pillar: '/cadeau-naissance-personnalise',
    intro: 'L\'affiche de naissance personnalisée, c\'est la pièce maîtresse de la chambre de bébé. Le prénom en lettres artistiques, la date de naissance, le poids, la taille — et au centre, le portrait du nouveau-né sublimé par notre IA. Choisissez l\'aquarelle pour une douceur pastel, l\'illustration pour une ambiance joyeuse, ou le minimaliste pour un rendu épuré. Imprimée sur papier premium en France, c\'est un souvenir qui ne prend pas de place dans la valise de maternité, mais qui prend toute la place dans le cœur.',
    secondaryKws: ['affiche prénom bébé', 'affiche chambre bébé personnalisée', 'poster naissance personnalisé'],
  },
};

// Helper to get page data
export function getPage(slug) {
  return PAGES[slug] || null;
}

// Get all page slugs
export function getAllSlugs() {
  return Object.keys(PAGES);
}
