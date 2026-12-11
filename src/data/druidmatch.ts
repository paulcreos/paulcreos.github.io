export type GameLang = 'en' | 'ga' | 'es' | 'pt' | 'de' | 'fr' | 'it' | 'pl' | 'sk' | 'cs';

export const DRUIDMATCH_NON_EN_LANGS: Exclude<GameLang, 'en'>[] = [
  'ga',
  'es',
  'pt',
  'de',
  'fr',
  'it',
  'pl',
  'sk',
  'cs',
];

export const DRUIDMATCH_LINKS = {
  /** Replace with the live Google Play Store URL once published. */
  googlePlayUrl: '',
  /** Replace with the YouTube embed ID (e.g. "dQw4w9WgXcQ") once the gameplay trailer is uploaded. */
  youtubeTrailerId: '8iTc47zV2tA',
  /** Replace with the YouTube soundtrack video/playlist URL once published. */
  youtubeSoundtrackUrl: 'https://www.youtube.com/watch?v=CvDPt6CgPXM',
};

export interface DruidMatchCopy {
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  developer: string;
  tags: string[];
  ctaPrimary: string;
  ctaComingSoon: string;
  ctaHint: string;
  stats: { value: string; label: string }[];
  galleryTitle: string;
  galleryNote: string;
  trailerTitle: string;
  trailerPlaceholder: string;
  aboutTitle: string;
  aboutLead: string;
  aboutParagraphs: string[];
  pillarsTitle: string;
  pillars: { title: string; body: string }[];
  worldsTitle: string;
  worlds: {
    name: string;
    subtitle: string;
    access: string;
    description: string;
    image: string;
  }[];
  modesTitle: string;
  modes: { name: string; tag: string; body: string }[];
  detailsTitle: string;
  details: { label: string; value: string }[];
  privacyTitle: string;
  privacySummary: string;
  privacyLinkLabel: string;
  gallery: { src: string; caption: string }[];
}

function makeGallery(
  loc: 'en' | 'sk',
  captions: [string, string, string, string, string, string, string, string, string, string, string],
): { src: string; caption: string }[] {
  const files = [
    `screen_board_nemeton_${loc}.jpg`,
    `screen_board_gwynfyd_${loc}.jpg`,
    `screen_board_awen_${loc}.jpg`,
    `screen_thanks_${loc}.jpg`,
    `screen_book_animal_${loc}.jpg`,
    `screen_gateway_${loc}.jpg`,
    `screen_map_nemeton_${loc}.jpg`,
    `screen_worlds_${loc}.jpg`,
    `screen_book_awen_${loc}.jpg`,
    `screen_languages_${loc}.jpg`,
    `screen_title_${loc}.jpg`,
  ];
  // Ordered by visual impact: Awen ogham cutout, Gwynfyd frost cutout, White Stag thanks,
  // Gateway to Gwynfyd, Nemeton board, Book Raven, Book Awen symbol, Nemeton map, Three Worlds, Title, 10 Languages.
  const order = [2, 1, 3, 5, 0, 4, 8, 6, 7, 10, 9];
  return order.map((idx) => ({
    src: `/images/games/druidmatch/${files[idx]}`,
    caption: captions[idx],
  }));
}

export const DRUIDMATCH_COPY: Record<GameLang, DruidMatchCopy> = {
  en: {
    metaTitle: 'DruidMatch — Calm Celtic Match-3 for Android',
    metaDescription:
      'Match woodland symbols to restore sacred springs, ancient root bridges, and standing stones across 108 levels and three Celtic worlds. No ads, no timers.',
    subtitle: 'Restore Three Celtic Worlds · Match-3 Puzzle',
    developer: 'Paul Creos',
    tags: ['Puzzle', 'Match-3', 'Offline', 'No Ads', 'Single Player'],
    ctaPrimary: 'Get it on Google Play',
    ctaComingSoon: 'Coming Soon on Google Play',
    ctaHint: '72 levels free to play · Optional one-time unlock for World III (Awen)',
    stats: [
      { value: '108', label: 'Levels to restore' },
      { value: '3', label: 'Celtic worlds' },
      { value: '0', label: 'Ads or timers' },
      { value: '10', label: 'Languages' },
    ],
    galleryTitle: 'In-Game Screenshots',
    galleryNote: 'Captured directly from the game. Click any screenshot to view full size.',
    trailerTitle: 'Gameplay Trailer',
    trailerPlaceholder: 'Gameplay trailer and original Celtic soundtrack showcase coming soon on YouTube.',
    aboutTitle: 'About this game',
    aboutLead: 'A calm Celtic puzzle game to unwind and relax.',
    aboutParagraphs: [
      'Swap leaves, berries, herbs, feathers, and carved ogham stones to gather what the land needs. Across three Celtic worlds, you restore neglected springs, clear moss-grown root bridges, break through frost and double barriers, and reawaken ancient stone circles — without ads, countdown timers, or energy bars.',
      'Match four symbols to weave row and column runes, combine five to spark a rainbow burst, and pause or resume any board whenever you like. After every level, woodland animals and Celtic beings thank you for your help and unlock new pages in your Book of Lore.',
    ],
    pillarsTitle: 'Our calm-game promise',
    pillars: [
      { title: 'Zero ads & zero timers', body: 'No pop-ups, no energy refills, no forced daily streaks, and no pay-to-win boosters.' },
      { title: 'Fair & honest pricing', body: 'Nemeton and Gwynfyd (72 levels) are completely free. Awen (36 levels) is a single optional one-time unlock.' },
      { title: '100% offline & private', body: 'Play anywhere without an internet connection. Your progress stays strictly on your device.' },
      { title: 'Gentle soundscape', body: 'Twelve original Celtic ambient tracks and soft natural sound effects with independent volume controls.' },
    ],
    worldsTitle: 'Three Celtic Worlds',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'The Sacred Grove · 36 levels', access: 'Free', description: 'Restore neglected springs, woodland clearings, and mossy forest paths while unlocking your first companions in the Book of Lore.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'The Winter Circle · 36 levels', access: 'Free', description: 'Travel into frost-touched glades with shaped boards, icy barriers, and ancient root bridges waiting to be cleared.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'The Ogham Circle · 36 levels', access: 'One-time unlock', description: 'Awaken the ogham stones across mossy, frozen, and double-locked boards leading to the finale of the three worlds.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Two Ways to Play',
    modes: [
      { name: 'Relax', tag: 'Unlimited moves', body: 'Take your time with unlimited hints, free shuffling, and zero pressure. Stars reward efficiency without ever blocking progress.' },
      { name: 'Strategy', tag: 'Move limit · No timer', body: 'A thoughtful puzzle challenge with a finite move budget and separate progression, still completely free of real-time clocks.' },
    ],
    detailsTitle: 'Additional information',
    details: [
      { label: 'Platform', value: 'Android (iOS planned later)' },
      { label: 'Languages', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Book of Lore', value: '37 woodland animals & Celtic beings · 10 symbols' },
      { label: 'Music', value: '12 original Celtic ambient tracks' },
      { label: 'Accessibility', value: 'Reduce Motion mode & independent Music/SFX sliders' },
      { label: 'Engine', value: 'Godot 4' },
    ],
    privacyTitle: 'Data safety & privacy',
    privacySummary: 'DruidMatch does not collect personal data, does not include ad SDKs or analytics trackers, and stores your game progress locally on your device.',
    privacyLinkLabel: 'Read full Privacy Policy →',
    gallery: makeGallery('en', [
      'Nemeton — Match-3 Gameplay',
      'Gwynfyd — Shaped Board & Frost Barriers',
      'Awen — Ogham Stones & Double Root Barriers',
      'Animals Thank You After Every Level',
      'Book of Lore — Raven',
      'Gateway to Gwynfyd',
      'Nemeton — Sacred Grove Map',
      'Three Celtic Worlds',
      'Book of Lore — Awen Symbol',
      '10 Languages on One Screen',
      'DruidMatch — Title Screen',
    ]),
  },

  ga: {
    metaTitle: 'DruidMatch — Cluiche Meaitseáil-3 Ceiltigh ar Android',
    metaDescription:
      'Meaitseáil siombailí coille chun toibreacha naofa, droichid fréamhacha agus clocha oghaim a athchóiriú thar 108 leibhéal agus trí dhomhan Ceilteach. Gan fógraí, gan amadóirí.',
    subtitle: 'Athchóirigh Trí Dhomhan Ceilteach · Puzal Meaitseáil-3',
    developer: 'Paul Creos',
    tags: ['Puzal', 'Meaitseáil-3', 'As Líne', 'Gan Fógraí', 'Imreoir Aonair'],
    ctaPrimary: 'Faigh ar Google Play',
    ctaComingSoon: 'Ag Teacht Go Luath ar Google Play',
    ctaHint: '72 leibhéal saor in aisce · Díghlasáil aonuaire roghnach do Domhan III (Awen)',
    stats: [
      { value: '108', label: 'Leibhéal le hathchóiriú' },
      { value: '3', label: 'Domhan Ceilteach' },
      { value: '0', label: 'Fógra nó amadóir' },
      { value: '10', label: 'Teanga' },
    ],
    galleryTitle: 'Seatanna ón gCluiche',
    galleryNote: 'Gafa go díreach ón gcluiche. Cliceáil ar aon íomhá chun í a mhéadú.',
    trailerTitle: 'Físeán Imeartha',
    trailerPlaceholder: 'Físeán imeartha agus fuaimrian Ceilteach bunaidh ag teacht go luath ar YouTube.',
    aboutTitle: 'Faoi an gcluiche seo',
    aboutLead: 'Cluiche puzal Ceilteach ciúin le do scíth a ligean.',
    aboutParagraphs: [
      'Malartaigh duilleoga, caora, luibheanna, cleití agus clocha oghaim chun an méid a theastaíonn ón talamh a bhailiú. Thar trí dhomhan Ceilteach, athchóiríonn tú toibreacha, glanann tú droichid fréamhacha agus briseann tú trí sioc agus bacainní dúbailte — gan fógraí, gan amadóirí agus gan fuinneamh.',
      'Meaitseáil ceithre shiombail chun rún a fhí, comhcheangail cúig cinn le haghaidh splanc bogha báistí, agus cuir an cluiche ar sos ag am ar bith. Tar éis gach leibhéil, gabhann ainmhithe coille agus créatúir Cheilteacha buíochas leat agus díghlasálann siad leathanaigh nua i Leabhar an Eolais.',
    ],
    pillarsTitle: 'Ár ngealltanas cluiche chiúin',
    pillars: [
      { title: 'Gan fógraí ná amadóirí', body: 'Gan fuinneoga aníos, gan barraí fuinnimh, gan sraitheanna laethúla éigeantacha.' },
      { title: 'Praghsáil chothrom', body: 'Tá Nemeton agus Gwynfyd (72 leibhéal) saor in aisce. Díghlasáil aonuaire roghnach is ea Awen (36 leibhéal).' },
      { title: '100% as líne & príobháideach', body: 'Imir áit ar bith gan idirlíon. Fanann do dhul chun cinn ar do ghléas amháin.' },
      { title: 'Fuaimdhreach séimh', body: 'Dhá rian déag Cheilteacha bunaidh agus fuaimeanna nádúrtha boga le rialtáin toirte neamhspleácha.' },
    ],
    worldsTitle: 'Trí Dhomhan Ceilteach',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'An Garrán Naofa · 36 leibhéal', access: 'Saor in aisce', description: 'Athchóirigh toibreacha, machairí coille agus cosáin caonaigh agus bailigh do chéad chompánaigh i Leabhar an Eolais.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Ciorcal an Gheimhridh · 36 leibhéal', access: 'Saor in aisce', description: 'Taistil go gleannta siocmhaire le cláir mhúnlaithe, bacainní oighir agus droichid fréamhacha.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Ciorcal an Oghaim · 36 leibhéal', access: 'Díghlasáil aonuaire', description: 'Dúisigh na clocha oghaim ar chláir le caonach, sioc agus bacainní dúbailte go críoch na dtrí dhomhan.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Dhá Mhód Imeartha',
    modes: [
      { name: 'Suaimhneas', tag: 'Gluaiseachtaí gan teorainn', body: 'Glac do chuid ama le leideanna agus suaitheadh saor in aisce, gan aon bhrú.' },
      { name: 'Straitéis', tag: 'Teorainn gluaiseachtaí · Gan amadóir', body: 'Dúshlán machnamhach le buiséad gluaiseachtaí agus dul chun cinn ar leith, gan aon chlog.' },
    ],
    detailsTitle: 'Eolas breise',
    details: [
      { label: 'Ardán', value: 'Android (iOS beartaithe níos déanaí)' },
      { label: 'Teangacha', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Leabhar an Eolais', value: '37 ainmhí & créatúr Ceilteach · 10 siombail' },
      { label: 'Ceol', value: '12 rian Ceilteach bunaidh' },
      { label: 'Inrochtaineacht', value: 'Laghdaigh Gluaiseacht & sleamhnáin toirte neamhspleácha' },
      { label: 'Inneall', value: 'Godot 4' },
    ],
    privacyTitle: 'Príobháideacht & sábháilteacht sonraí',
    privacySummary: 'Ní bhailíonn DruidMatch aon sonraí pearsanta, níl aon rianairí fógraí ann, agus stóráiltear do dhul chun cinn go háitiúil ar do ghléas.',
    privacyLinkLabel: 'Léigh an Polasaí Príobháideachta (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Imirt Meaitseáil-3',
      'Gwynfyd — Clár Múnlaithe & Sioc',
      'Awen — Clocha Oghaim & Bacainní Fréamhacha',
      'Buíochas ó Ainmhithe Tar Éis Gach Leibhéil',
      'Leabhar an Eolais — Fiach Dubh',
      'Geata go Gwynfyd',
      'Nemeton — Léarscáil an Gharráin',
      'Trí Dhomhan Ceilteach',
      'Leabhar an Eolais — Siombail Awen',
      '10 dTeanga ar Aon Scáileán',
      'DruidMatch — Scáileán Teidil',
    ]),
  },

  es: {
    metaTitle: 'DruidMatch — Match-3 Celta Tranquilo para Android',
    metaDescription:
      'Combina símbolos del bosque para restaurar manantiales sagrados, puentes de raíces y piedras ogham en 108 niveles y tres mundos celtas. Sin anuncios ni temporizadores.',
    subtitle: 'Restaura Tres Mundos Celtas · Puzle Match-3',
    developer: 'Paul Creos',
    tags: ['Puzle', 'Match-3', 'Sin conexión', 'Sin anuncios', 'Un jugador'],
    ctaPrimary: 'Descargar en Google Play',
    ctaComingSoon: 'Próximamente en Google Play',
    ctaHint: '72 niveles gratis · Desbloqueo único opcional para el Mundo III (Awen)',
    stats: [
      { value: '108', label: 'Niveles por restaurar' },
      { value: '3', label: 'Mundos celtas' },
      { value: '0', label: 'Anuncios ni relojes' },
      { value: '10', label: 'Idiomas' },
    ],
    galleryTitle: 'Capturas del juego',
    galleryNote: 'Capturadas directamente del juego. Haz clic en cualquier imagen para ampliarla.',
    trailerTitle: 'Tráiler de juego',
    trailerPlaceholder: 'Tráiler de juego y banda sonora celta original próximamente en YouTube.',
    aboutTitle: 'Acerca de este juego',
    aboutLead: 'Un tranquilo juego celta de puzles para desconectar y relajarse.',
    aboutParagraphs: [
      'Intercambia hojas, bayas, hierbas, plumas y piedras ogham para reunir lo que la tierra necesita. A lo largo de tres mundos celtas restauras manantiales olvidados, despejas puentes de raíces, rompes escarcha y barreras dobles y despiertas círculos de piedra — sin anuncios, sin cronómetros y sin energía.',
      'Combina cuatro símbolos para crear runas de fila o columna, une cinco para desatar un destello arcoíris y pausa cualquier partida cuando quieras. Tras cada nivel, animales del bosque y seres celtas te dan las gracias y desbloquean nuevas páginas en tu Libro del Saber.',
    ],
    pillarsTitle: 'Nuestra promesa de juego tranquilo',
    pillars: [
      { title: 'Cero anuncios y cero relojes', body: 'Sin ventanas emergentes, sin energía, sin rachas diarias obligatorias ni micropagos abusivos.' },
      { title: 'Precio justo y transparente', body: 'Nemeton y Gwynfyd (72 niveles) son totalmente gratis. Awen (36 niveles) se desbloquea con un único pago opcional.' },
      { title: '100% sin conexión y privado', body: 'Juega en cualquier lugar sin internet. Tu progreso se guarda únicamente en tu dispositivo.' },
      { title: 'Paisaje sonoro sereno', body: 'Doce temas celtas ambientales originales y sonidos suaves de la naturaleza con controles independientes.' },
    ],
    worldsTitle: 'Tres Mundos Celtas',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'El Bosque Sagrado · 36 niveles', access: 'Gratis', description: 'Restaura manantiales, claros y senderos cubiertos de musgo mientras desbloqueas tus primeros compañeros en el Libro del Saber.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'El Círculo Invernal · 36 niveles', access: 'Gratis', description: 'Adéntrate en claros helados con tableros de formas variadas, barreras de escarcha y antiguos puentes de raíces.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'El Círculo Ogham · 36 niveles', access: 'Desbloqueo único', description: 'Despierta las piedras ogham en tableros con musgo, hielo y barreras dobles hasta el final de los tres mundos.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Dos Modos de Juego',
    modes: [
      { name: 'Relax', tag: 'Movimientos ilimitados', body: 'Tómate tu tiempo con pistas ilimitadas y barajado gratuito, sin presión alguna.' },
      { name: 'Estrategia', tag: 'Límite de movimientos · Sin reloj', body: 'Un reto lógico con límite de movimientos y progreso independiente, siempre sin cuenta atrás.' },
    ],
    detailsTitle: 'Información adicional',
    details: [
      { label: 'Plataforma', value: 'Android (iOS previsto más adelante)' },
      { label: 'Idiomas', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Libro del Saber', value: '37 animales y seres celtas · 10 símbolos' },
      { label: 'Música', value: '12 pistas celtas ambientales originales' },
      { label: 'Accesibilidad', value: 'Modo Reducir movimiento y volumen independiente' },
      { label: 'Motor', value: 'Godot 4' },
    ],
    privacyTitle: 'Seguridad de datos y privacidad',
    privacySummary: 'DruidMatch no recopila datos personales, no incluye rastreadores ni anuncios y guarda todo tu progreso de forma local en tu dispositivo.',
    privacyLinkLabel: 'Leer Política de Privacidad (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Partida Match-3',
      'Gwynfyd — Tablero con forma y escarcha',
      'Awen — Piedras Ogham y barreras de raíces',
      'Los animales te agradecen tras cada nivel',
      'Libro del Saber — Cuervo',
      'Puerta hacia Gwynfyd',
      'Nemeton — Mapa del bosque sagrado',
      'Tres mundos celtas',
      'Libro del Saber — Símbolo Awen',
      '10 idiomas en una sola pantalla',
      'DruidMatch — Pantalla inicial',
    ]),
  },

  pt: {
    metaTitle: 'DruidMatch — Match-3 Celta Tranquilo para Android',
    metaDescription:
      'Combine símbolos da floresta para restaurar nascentes sagradas, pontes de raízes e pedras ogham em 108 níveis e três mundos celtas. Sem anúncios nem temporizadores.',
    subtitle: 'Restaure Três Mundos Celtas · Puzzle Match-3',
    developer: 'Paul Creos',
    tags: ['Puzzle', 'Match-3', 'Offline', 'Sem anúncios', 'Um jogador'],
    ctaPrimary: 'Baixar no Google Play',
    ctaComingSoon: 'Em breve no Google Play',
    ctaHint: '72 níveis grátis · Desbloqueio único opcional para o Mundo III (Awen)',
    stats: [
      { value: '108', label: 'Níveis para restaurar' },
      { value: '3', label: 'Mundos celtas' },
      { value: '0', label: 'Anúncios ou relógios' },
      { value: '10', label: 'Idiomas' },
    ],
    galleryTitle: 'Capturas do jogo',
    galleryNote: 'Capturadas diretamente do jogo. Clique em qualquer imagem para ampliar.',
    trailerTitle: 'Trailer de jogabilidade',
    trailerPlaceholder: 'Trailer de jogabilidade e trilha sonora celta original em breve no YouTube.',
    aboutTitle: 'Sobre este jogo',
    aboutLead: 'Um jogo celta tranquilo de quebra-cabeças para descansar e relaxar.',
    aboutParagraphs: [
      'Troque folhas, frutos silvestres, ervas, penas e pedras ogham para reunir o que a terra precisa. Em três mundos celtas, você restaura nascentes esquecidas, limpa pontes de raízes, quebra gelo e barreiras duplas e desperta círculos de pedra — sem anúncios, sem cronômetros e sem barra de energia.',
      'Combine quatro símbolos para criar runas de linha ou coluna, una cinco para liberar um clarão arco-íris e pause quando quiser. Após cada nível, animais da floresta e seres celtas agradecem sua ajuda e desbloqueiam novas páginas no Livro do Saber.',
    ],
    pillarsTitle: 'Nossa promessa de jogo tranquilo',
    pillars: [
      { title: 'Zero anúncios e zero relógios', body: 'Sem pop-ups, sem recargas de energia, sem sequências diárias forçadas.' },
      { title: 'Preço justo e honesto', body: 'Nemeton e Gwynfyd (72 níveis) são totalmente gratuitos. Awen (36 níveis) tem desbloqueio único opcional.' },
      { title: '100% offline e privado', body: 'Jogue em qualquer lugar sem internet. Seu progresso fica salvo apenas no seu aparelho.' },
      { title: 'Trilha sonora serena', body: 'Doze faixas celtas ambientes originais e sons suaves da natureza com controles independentes.' },
    ],
    worldsTitle: 'Três Mundos Celtas',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'O Bosque Sagrado · 36 níveis', access: 'Grátis', description: 'Restaure nascentes, clareiras e trilhas de musgo enquanto desbloqueia seus primeiros companheiros no Livro do Saber.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'O Círculo de Inverno · 36 níveis', access: 'Grátis', description: 'Explore clareiras geladas com tabuleiros variados, barreiras de geada e antigas pontes de raízes.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'O Círculo Ogham · 36 níveis', access: 'Desbloqueio único', description: 'Desperte as pedras ogham em tabuleiros com musgo, gelo e barreiras duplas até o desfecho dos três mundos.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Dois Modos de Jogo',
    modes: [
      { name: 'Relax', tag: 'Jogadas ilimitadas', body: 'Jogue sem pressa com dicas ilimitadas e embaralhamento livre, sem pressão.' },
      { name: 'Estratégia', tag: 'Limite de jogadas · Sem relógio', body: 'Um desafio lógico com limite de movimentos e progresso separado, sempre sem cronômetro.' },
    ],
    detailsTitle: 'Informações adicionais',
    details: [
      { label: 'Plataforma', value: 'Android (iOS planejado depois)' },
      { label: 'Idiomas', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Livro do Saber', value: '37 animais e seres celtas · 10 símbolos' },
      { label: 'Música', value: '12 faixas celtas ambientes originais' },
      { label: 'Acessibilidade', value: 'Reduzir movimento e controle independente de volume' },
      { label: 'Motor', value: 'Godot 4' },
    ],
    privacyTitle: 'Privacidade e segurança',
    privacySummary: 'DruidMatch não coleta dados pessoais, não inclui anúncios nem rastreadores e salva seu progresso localmente no dispositivo.',
    privacyLinkLabel: 'Ler Política de Privacidade (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Jogabilidade Match-3',
      'Gwynfyd — Tabuleiro recortado e geada',
      'Awen — Pedras Ogham e barreiras de raízes',
      'Animais agradecem após cada nível',
      'Livro do Saber — Corvo',
      'Portal para Gwynfyd',
      'Nemeton — Mapa do bosque sagrado',
      'Três mundos celtas',
      'Livro do Saber — Símbolo Awen',
      '10 idiomas em uma só tela',
      'DruidMatch — Tela inicial',
    ]),
  },

  de: {
    metaTitle: 'DruidMatch — Ruhiges Keltisches Match-3 für Android',
    metaDescription:
      'Kombiniere Waldsymbole, um heilige Quellen, Wurzelbrücken und Ogham-Steine in 108 Levels und drei keltischen Welten zu erneuern. Ohne Werbung und ohne Timer.',
    subtitle: 'Erneuere Drei Keltische Welten · Match-3-Puzzle',
    developer: 'Paul Creos',
    tags: ['Puzzle', 'Match-3', 'Offline', 'Keine Werbung', 'Einzelspieler'],
    ctaPrimary: 'Bei Google Play holen',
    ctaComingSoon: 'Bald bei Google Play',
    ctaHint: '72 Level kostenlos · Optionaler Einmalkauf für Welt III (Awen)',
    stats: [
      { value: '108', label: 'Level zu erneuern' },
      { value: '3', label: 'Keltische Welten' },
      { value: '0', label: 'Werbung & Timer' },
      { value: '10', label: 'Sprachen' },
    ],
    galleryTitle: 'Einblicke ins Spiel',
    galleryNote: 'Direkt im Spiel aufgenommen. Klicke auf ein Bild, um es zu vergrößern.',
    trailerTitle: 'Gameplay-Trailer',
    trailerPlaceholder: 'Gameplay-Trailer und keltischer Original-Soundtrack erscheinen bald auf YouTube.',
    aboutTitle: 'Über dieses Spiel',
    aboutLead: 'Ein ruhiges keltisches Puzzlespiel zum Abschalten und Entspannen.',
    aboutParagraphs: [
      'Tausche Blätter, Beeren, Kräuter, Federn und Ogham-Steine, um zu sammeln, was das Land braucht. In drei keltischen Welten erneuerst du vergessene Quellen, befreist alte Wurzelbrücken, durchbrichst Frost und doppelte Barrieren und erweckst Steinkreise — ganz ohne Werbung, Zeitdruck oder Energiebalken.',
      'Verbinde vier Symbole zu Reihen- oder Spaltenrunen, kombiniere fünf für einen Regenbogenfunken und pausiere jederzeit. Nach jedem Level danken dir Waldtiere und keltische Wesen und schalten neue Seiten im Buch des Wissens frei.',
    ],
    pillarsTitle: 'Unser Versprechen für ruhiges Spielen',
    pillars: [
      { title: 'Keine Werbung, keine Timer', body: 'Keine Pop-ups, keine Energie-Wartezeiten, keine täglichen Zwangsserien.' },
      { title: 'Faires Preismodell', body: 'Nemeton und Gwynfyd (72 Level) sind komplett kostenlos. Awen (36 Level) ist eine optionale Einmalfreischaltung.' },
      { title: '100 % offline & privat', body: 'Spiele überall ohne Internetverbindung. Dein Fortschritt bleibt ausschließlich auf deinem Gerät.' },
      { title: 'Sanfte Klangwelt', body: 'Zwölf keltische Ambient-Stücke und weiche Naturklänge mit getrennten Lautstärkereglern.' },
    ],
    worldsTitle: 'Drei Keltische Welten',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'Der Heilige Hain · 36 Level', access: 'Kostenlos', description: 'Erneuere Quellen, Lichtungen und moosige Waldpfade und sammle deine ersten Gefährten im Buch des Wissens.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Der Winterkreis · 36 Level', access: 'Kostenlos', description: 'Erkunde frostige Lichtungen mit geformten Spielfeldern, Eisbarrieren und alten Wurzelbrücken.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Der Ogham-Kreis · 36 Level', access: 'Einmalkauf', description: 'Erwecke die Ogham-Steine auf bemoosten, vereisten und doppelt gesperrten Feldern bis zum Finale.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Zwei Spielmodi',
    modes: [
      { name: 'Entspannt', tag: 'Unbegrenzte Züge', body: 'Spiele ganz ohne Druck mit unbegrenzten Hinweisen und kostenlosem Mischen.' },
      { name: 'Strategie', tag: 'Zuglimit · Kein Timer', body: 'Eine durchdachte Knobelei mit festem Zugbudget und eigenem Fortschritt — immer ohne Uhr.' },
    ],
    detailsTitle: 'Weitere Informationen',
    details: [
      { label: 'Plattform', value: 'Android (iOS später geplant)' },
      { label: 'Sprachen', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Buch des Wissens', value: '37 Tiere & keltische Wesen · 10 Symbole' },
      { label: 'Musik', value: '12 keltische Ambient-Stücke' },
      { label: 'Barrierefreiheit', value: 'Bewegung reduzieren & getrennte Musik-/SFX-Regler' },
      { label: 'Engine', value: 'Godot 4' },
    ],
    privacyTitle: 'Datenschutz',
    privacySummary: 'DruidMatch erhebt keine personenbezogenen Daten, enthält keine Werbe- oder Tracking-SDKs und speichert deinen Fortschritt lokal.',
    privacyLinkLabel: 'Datenschutzerklärung lesen (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Match-3-Gameplay',
      'Gwynfyd — Geformtes Spielfeld & Frost',
      'Awen — Ogham-Steine & Wurzelbarrieren',
      'Waldtiere danken dir nach jedem Level',
      'Buch des Wissens — Rabe',
      'Tor nach Gwynfyd',
      'Nemeton — Karte des Heiligen Hains',
      'Drei keltische Welten',
      'Buch des Wissens — Awen-Symbol',
      '10 Sprachen auf einem Bildschirm',
      'DruidMatch — Titelbildschirm',
    ]),
  },

  fr: {
    metaTitle: 'DruidMatch — Match-3 Celtique Apaisant sur Android',
    metaDescription:
      'Associez les symboles de la forêt pour restaurer sources sacrées, ponts de racines et pierres ogham sur 108 niveaux et trois mondes celtiques. Sans publicité ni chrono.',
    subtitle: 'Restaurez Trois Mondes Celtiques · Puzzle Match-3',
    developer: 'Paul Creos',
    tags: ['Puzzle', 'Match-3', 'Hors ligne', 'Sans pub', 'Solo'],
    ctaPrimary: 'Télécharger sur Google Play',
    ctaComingSoon: 'Bientôt sur Google Play',
    ctaHint: '72 niveaux gratuits · Déblocage unique optionnel pour le Monde III (Awen)',
    stats: [
      { value: '108', label: 'Niveaux à restaurer' },
      { value: '3', label: 'Mondes celtiques' },
      { value: '0', label: 'Pub ni chrono' },
      { value: '10', label: 'Langues' },
    ],
    galleryTitle: 'Captures en jeu',
    galleryNote: 'Capturées directement dans le jeu. Cliquez sur une image pour l’agrandir.',
    trailerTitle: 'Bande-annonce',
    trailerPlaceholder: 'Bande-annonce de gameplay et bande originale celtique bientôt sur YouTube.',
    aboutTitle: 'À propos de ce jeu',
    aboutLead: 'Un jeu de puzzle celtique apaisant pour se détendre et souffler.',
    aboutParagraphs: [
      'Échangez feuilles, baies, herbes, plumes et pierres ogham pour rassembler ce dont la terre a besoin. À travers trois mondes celtiques, restaurez des sources oubliées, dégagez des ponts de racines, brisez le givre et les doubles barrières et réveillez les cercles de pierres — sans publicité, sans compte à rebours ni jauge d’énergie.',
      'Associez quatre symboles pour tisser des runes de ligne ou de colonne, combinez-en cinq pour déclencher une étincelle arc-en-ciel et faites pause quand vous voulez. Après chaque niveau, animaux et êtres celtiques vous remercient et enrichissent votre Livre du Savoir.',
    ],
    pillarsTitle: 'Notre promesse de jeu paisible',
    pillars: [
      { title: 'Zéro pub & zéro chrono', body: 'Aucun pop-up, aucune recharge d’énergie, aucune série quotidienne imposée.' },
      { title: 'Tarification honnête', body: 'Nemeton et Gwynfyd (72 niveaux) sont gratuits. Awen (36 niveaux) se débloque en un seul achat optionnel.' },
      { title: '100 % hors ligne & privé', body: 'Jouez partout sans connexion. Votre progression reste uniquement sur votre appareil.' },
      { title: 'Ambiance sonore douce', body: 'Douze pistes celtiques originales et bruitages naturels avec réglages indépendants.' },
    ],
    worldsTitle: 'Trois Mondes Celtiques',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'Le Bosquet Sacré · 36 niveaux', access: 'Gratuit', description: 'Restaurez sources, clairières et sentiers moussus tout en découvrant vos premiers compagnons dans le Livre du Savoir.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Le Cercle d’Hiver · 36 niveaux', access: 'Gratuit', description: 'Parcourez des clairières givrées aux plateaux découpés, barrières de glace et vieux ponts de racines.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Le Cercle Ogham · 36 niveaux', access: 'Déblocage unique', description: 'Réveillez les pierres ogham sur des plateaux moussus, gelés et doublement verrouillés jusqu’au final.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Deux Façons de Jouer',
    modes: [
      { name: 'Détente', tag: 'Coups illimités', body: 'Prenez votre temps avec indices illimités et mélange gratuit, sans aucune pression.' },
      { name: 'Stratégie', tag: 'Limite de coups · Sans chrono', body: 'Un défi réfléchi avec un budget de coups et une progression distincte, toujours sans horloge.' },
    ],
    detailsTitle: 'Informations complémentaires',
    details: [
      { label: 'Plateforme', value: 'Android (iOS prévu ensuite)' },
      { label: 'Langues', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Livre du Savoir', value: '37 animaux et êtres celtiques · 10 symboles' },
      { label: 'Musique', value: '12 morceaux celtiques ambiants originaux' },
      { label: 'Accessibilité', value: 'Réduire les mouvements et volume indépendant' },
      { label: 'Moteur', value: 'Godot 4' },
    ],
    privacyTitle: 'Confidentialité',
    privacySummary: 'DruidMatch ne collecte aucune donnée personnelle, n’inclut ni publicité ni traceurs et stocke votre progression localement.',
    privacyLinkLabel: 'Lire la politique de confidentialité (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Partie Match-3',
      'Gwynfyd — Plateau découpé et givre',
      'Awen — Pierres Ogham et racines',
      'Les animaux vous remercient après chaque niveau',
      'Livre du Savoir — Corbeau',
      'Portail vers Gwynfyd',
      'Nemeton — Carte du Bosquet Sacré',
      'Trois mondes celtiques',
      'Livre du Savoir — Symbole Awen',
      '10 langues sur un seul écran',
      'DruidMatch — Écran titre',
    ]),
  },

  it: {
    metaTitle: 'DruidMatch — Match-3 Celtico Rilassante per Android',
    metaDescription:
      'Abbina simboli del bosco per ripristinare sorgenti sacre, ponti di radici e pietre ogham in 108 livelli e tre mondi celtici. Senza pubblicità né timer.',
    subtitle: 'Ripristina Tre Mondi Celtici · Puzzle Match-3',
    developer: 'Paul Creos',
    tags: ['Puzzle', 'Match-3', 'Offline', 'Senza pubblicità', 'Giocatore singolo'],
    ctaPrimary: 'Scarica su Google Play',
    ctaComingSoon: 'In arrivo su Google Play',
    ctaHint: '72 livelli gratis · Sblocco unico opzionale per il Mondo III (Awen)',
    stats: [
      { value: '108', label: 'Livelli da ripristinare' },
      { value: '3', label: 'Mondi celtici' },
      { value: '0', label: 'Pubblicità o timer' },
      { value: '10', label: 'Lingue' },
    ],
    galleryTitle: 'Schermate di gioco',
    galleryNote: 'Catturate direttamente dal gioco. Clicca su un’immagine per ingrandirla.',
    trailerTitle: 'Trailer di gioco',
    trailerPlaceholder: 'Trailer di gioco e colonna sonora celtica originale in arrivo su YouTube.',
    aboutTitle: 'Informazioni sul gioco',
    aboutLead: 'Un tranquillo gioco puzzle celtico per staccare e rilassarsi.',
    aboutParagraphs: [
      'Scambia foglie, bacche, erbe, piume e pietre ogham per raccogliere ciò di cui la terra ha bisogno. In tre mondi celtici ripristini sorgenti dimenticate, liberi ponti di radici, spezzi brina e doppie barriere e risvegli antichi cerchi di pietre — senza pubblicità, senza timer e senza energia.',
      'Abbina quattro simboli per creare rune di riga o colonna, uniscine cinque per un bagliore arcobaleno e metti in pausa quando vuoi. Dopo ogni livello, animali del bosco e creature celtiche ti ringraziano e sbloccano nuove pagine nel Libro della Sapienza.',
    ],
    pillarsTitle: 'La nostra promessa di gioco sereno',
    pillars: [
      { title: 'Zero pubblicità e zero timer', body: 'Nessun pop-up, nessuna ricarica di energia, nessuna serie giornaliera forzata.' },
      { title: 'Prezzo chiaro e onesto', body: 'Nemeton e Gwynfyd (72 livelli) sono gratis. Awen (36 livelli) è un unico sblocco opzionale.' },
      { title: '100% offline e privato', body: 'Gioca ovunque senza internet. I tuoi progressi restano solo sul tuo dispositivo.' },
      { title: 'Suoni rilassanti', body: 'Dodici brani celtici ambient originali ed effetti naturali con volumi indipendenti.' },
    ],
    worldsTitle: 'Tre Mondi Celtici',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'Il Bosco Sacro · 36 livelli', access: 'Gratis', description: 'Ripristina sorgenti, radure e sentieri muschiosi scoprendo i primi compagni nel Libro della Sapienza.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Il Cerchio d’Inverno · 36 livelli', access: 'Gratis', description: 'Esplora radure ghiacciate con tavole sagomate, barriere di brina e antichi ponti di radici.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Il Cerchio Ogham · 36 livelli', access: 'Sblocco unico', description: 'Risveglia le pietre ogham tra muschio, ghiaccio e doppie barriere fino al finale dei tre mondi.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Due Modi di Giocare',
    modes: [
      { name: 'Relax', tag: 'Mosse illimitate', body: 'Prenditi tutto il tempo che vuoi con suggerimenti illimitati e mescolamento gratuito.' },
      { name: 'Strategia', tag: 'Limite di mosse · Senza timer', body: 'Una sfida ragionata con un numero fisso di mosse e progressi separati, sempre senza orologio.' },
    ],
    detailsTitle: 'Informazioni aggiuntive',
    details: [
      { label: 'Piattaforma', value: 'Android (iOS previsto in seguito)' },
      { label: 'Lingue', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Libro della Sapienza', value: '37 animali e creature celtiche · 10 simboli' },
      { label: 'Musica', value: '12 brani celtici ambient originali' },
      { label: 'Accessibilità', value: 'Riduci movimento e volumi indipendenti' },
      { label: 'Motore', value: 'Godot 4' },
    ],
    privacyTitle: 'Privacy e sicurezza dei dati',
    privacySummary: 'DruidMatch non raccoglie dati personali, non contiene pubblicità né tracker e salva i progressi localmente sul dispositivo.',
    privacyLinkLabel: 'Leggi l’Informativa sulla Privacy (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Gameplay Match-3',
      'Gwynfyd — Tavola sagomata e brina',
      'Awen — Pietre Ogham e radici',
      'Gli animali ti ringraziano dopo ogni livello',
      'Libro della Sapienza — Corvo',
      'Portale verso Gwynfyd',
      'Nemeton — Mappa del Bosco Sacro',
      'Tre mondi celtici',
      'Libro della Sapienza — Simbolo Awen',
      '10 lingue su un’unica schermata',
      'DruidMatch — Schermata iniziale',
    ]),
  },

  pl: {
    metaTitle: 'DruidMatch — Spokojna Celtycka Gra Match-3 na Androida',
    metaDescription:
      'Łącz leśne symbole, aby odnowić święte źródła, mosty z korzeni i kamienie ogamiczne na 108 poziomach w trzech celtyckich światach. Bez reklam i bez stopera.',
    subtitle: 'Odnów Trzy Celtyckie Światy · Łamigłówka Match-3',
    developer: 'Paul Creos',
    tags: ['Logiczna', 'Match-3', 'Offline', 'Bez reklam', 'Dla jednego gracza'],
    ctaPrimary: 'Pobierz w Google Play',
    ctaComingSoon: 'Wkrótce w Google Play',
    ctaHint: '72 poziomy za darmo · Opcjonalne jednorazowe odblokowanie Świata III (Awen)',
    stats: [
      { value: '108', label: 'Poziomów do odnowienia' },
      { value: '3', label: 'Celtyckie światy' },
      { value: '0', label: 'Reklam i stoperów' },
      { value: '10', label: 'Języków' },
    ],
    galleryTitle: 'Zrzuty ekranu z gry',
    galleryNote: 'Zrobione bezpośrednio w grze. Kliknij dowolny obraz, aby go powiększyć.',
    trailerTitle: 'Zwiastun rozgrywki',
    trailerPlaceholder: 'Zwiastun rozgrywki oraz oryginalna celtycka ścieżka dźwiękowa wkrótce na YouTube.',
    aboutTitle: 'O tej grze',
    aboutLead: 'Spokojna celtycka gra logiczna na odpoczynek i relaks.',
    aboutParagraphs: [
      'Zamieniaj liście, jagody, zioła, pióra i kamienie ogamiczne, aby zebrać to, czego potrzebuje ziemia. W trzech celtyckich światach odnawiasz zapomniane źródła, oczyszczasz mosty z korzeni, kruszysz szron i podwójne blokady oraz budzisz kamienne kręgi — bez reklam, bez odliczania czasu i bez pasków energii.',
      'Połącz cztery symbole, by utkać runy wiersza lub kolumny, połącz pięć, by wywołać tęczowy rozbłysk, i przerwij grę w dowolnej chwili. Po każdym poziomie leśne zwierzęta i celtyckie istoty dziękują ci za pomoc i otwierają nowe strony w Księdze Wiedzy.',
    ],
    pillarsTitle: 'Nasza obietnica spokojnej gry',
    pillars: [
      { title: 'Zero reklam i zero stopera', body: 'Bez wyskakujących okien, bez odnawiania energii i bez wymuszonych codziennych serii.' },
      { title: 'Uczciwa cena', body: 'Nemeton i Gwynfyd (72 poziomy) są całkowicie darmowe. Awen (36 poziomów) to jedno opcjonalne odblokowanie.' },
      { title: '100% offline i prywatnie', body: 'Graj wszędzie bez dostępu do internetu. Twój postęp zostaje wyłącznie na urządzeniu.' },
      { title: 'Kojarzące się z naturą dźwięki', body: 'Dwanaście autorskich celtyckich utworów ambientowych i łagodne odgłosy natury.' },
    ],
    worldsTitle: 'Trzy Celtyckie Światy',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'Święty Gaj · 36 poziomów', access: 'Za darmo', description: 'Odnawiaj źródła, polany i mszyste ścieżki, odkrywając pierwszych towarzyszy w Księdze Wiedzy.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Zimowy Krąg · 36 poziomów', access: 'Za darmo', description: 'Wyrusz na oszronione polany z nieregularnymi planszami, lodowymi barierami i mostami z korzeni.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Krąg Ogamiczny · 36 poziomów', access: 'Jednorazowe odblokowanie', description: 'Obudź kamienie ogamiczne na planszach z mchem, szronem i podwójnymi blokadami aż do finału.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Dwa Tryby Gry',
    modes: [
      { name: 'Relaks', tag: 'Nieograniczone ruchy', body: 'Graj spokojnie z nielimitowanymi podpowiedziami i darmowym tasowaniem, bez presji.' },
      { name: 'Strategia', tag: 'Limit ruchów · Bez stopera', body: 'Przemyślane wyzwanie z ograniczoną liczbą ruchów i osobnym postępem — wciąż bez zegara.' },
    ],
    detailsTitle: 'Dodatkowe informacje',
    details: [
      { label: 'Platforma', value: 'Android (iOS planowany później)' },
      { label: 'Języki', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Księga Wiedzy', value: '37 zwierząt i celtyckich istot · 10 symboli' },
      { label: 'Muzyka', value: '12 oryginalnych celtyckich utworów ambientowych' },
      { label: 'Dostępność', value: 'Ogranicz ruch i niezależna regulacja głośności' },
      { label: 'Silnik', value: 'Godot 4' },
    ],
    privacyTitle: 'Prywatność i bezpieczeństwo danych',
    privacySummary: 'DruidMatch nie zbiera danych osobowych, nie zawiera reklam ani narzędzi śledzących, a postęp zapisuje wyłącznie lokalnie.',
    privacyLinkLabel: 'Przeczytaj Politykę Prywatności (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Rozgrywka Match-3',
      'Gwynfyd — Nieregularna plansza i szron',
      'Awen — Kamienie ogamiczne i korzenie',
      'Zwierzęta dziękują po każdym poziomie',
      'Księga Wiedzy — Kruk',
      'Brama do Gwynfyd',
      'Nemeton — Mapa Świętego Gaju',
      'Trzy celtyckie światy',
      'Księga Wiedzy — Symbol Awen',
      '10 języków na jednym ekranie',
      'DruidMatch — Ekran tytułowy',
    ]),
  },

  sk: {
    metaTitle: 'DruidMatch — Pokojná keltská Match-3 hra pre Android',
    metaDescription:
      'Spájaj lesné symboly, obnov posvätné pramene, staré koreňové mosty a kamenné kruhy v 108 leveloch naprieč troma keltskými svetmi. Bez reklám a bez časovačov.',
    subtitle: 'Obnov tri keltské svety · Match-3 hádanky',
    developer: 'Paul Creos',
    tags: ['Logická', 'Match-3', 'Offline', 'Bez reklám', 'Pre jedného hráča'],
    ctaPrimary: 'Stiahnuť na Google Play',
    ctaComingSoon: 'Už čoskoro na Google Play',
    ctaHint: '72 levelov úplne zdarma · Voliteľné jednorazové odomknutie 3. sveta (Awen)',
    stats: [
      { value: '108', label: 'Levelov na obnovenie' },
      { value: '3', label: 'Keltské svety' },
      { value: '0', label: 'Reklám a časovačov' },
      { value: '10', label: 'Jazykov' },
    ],
    galleryTitle: 'Zábery priamo z hry',
    galleryNote: 'Zachytené priamo z hry. Kliknutím na ľubovoľný záber ho zväčšíš.',
    trailerTitle: 'Ukážka z hrania',
    trailerPlaceholder: 'Video z hrania aj originálny keltský soundtrack pripravujeme na YouTube.',
    aboutTitle: 'O hre',
    aboutLead: 'Pokojná keltská hra na oddych a uvoľnenie.',
    aboutParagraphs: [
      'Vymieňaj listy, lesné plody, bylinky, pierka a ogamové kamene a zbieraj to, čo krajina potrebuje. V troch keltských svetoch obnovuješ zanedbané pramene, čistíš machom obrastené koreňové mosty, prerážaš mráz aj dvojité blokády a prebúdzaš kamenné kruhy — bez reklám, odpočítavania či čakania na energiu.',
      'Spojením štyroch symbolov vytvoríš riadkovú či stĺpcovú runu, spojením piatich dúhovú iskru a hru môžeš kedykoľvek prerušiť. Po každom leveli sa ti poďakuje lesné zviera alebo keltská bytosť a odomkne sa v tvojej Knihe poznania.',
    ],
    pillarsTitle: 'Náš sľub pokojnej hry',
    pillars: [
      { title: 'Žiadne reklamy ani časovače', body: 'Bez vyskakovacích okien, bez energie, bez núteného denného prihlasovania a bez pay-to-win.' },
      { title: 'Férová a jasná cena', body: 'Nemeton a Gwynfyd (72 levelov) sú zadarmo. Awen (36 levelov) je jedno voliteľné jednorazové odomknutie.' },
      { title: '100 % offline a v súkromí', body: 'Hraj kdekoľvek bez internetu. Celý postup ostáva výhradne v tvojom zariadení.' },
      { title: 'Jemná zvuková kulisa', body: 'Dvanásť originálnych keltských ambientných skladieb a prírodné zvuky s nezávislým ovládaním hlasitosti.' },
    ],
    worldsTitle: 'Tri keltské svety',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'Posvätný háj · 36 levelov', access: 'Zadarmo', description: 'Obnov zanedbané pramene, čistinky a machové chodníky a odomkni si prvých spoločníkov v Knihe poznania.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Zimný kruh · 36 levelov', access: 'Zadarmo', description: 'Vydaj sa do mrazom dotknutých čistín s tvarovanými plochami, ľadovými zábranami a starými koreňovými mostami.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Kruh ogamových kameňov · 36 levelov', access: 'Jednorazové odomknutie', description: 'Prebuď ogamové kamene cez machové, zamrznuté aj dvojito zamknuté polia až po záver putovania troma svetmi.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Dva herné režimy',
    modes: [
      { name: 'Relax', tag: 'Neobmedzené ťahy', body: 'Hraj bez tlaku s neobmedzenými nápovedami a miešaním zdarma. Hviezdy oceňujú šikovnosť, nikdy neblokujú postup.' },
      { name: 'Stratégia', tag: 'Limit ťahov · Bez stopiek', body: 'Premyslená logická výzva s obmedzeným počtom ťahov a samostatným postupom, stále úplne bez časového stresu.' },
    ],
    detailsTitle: 'Podrobnosti',
    details: [
      { label: 'Platforma', value: 'Android (iOS neskôr)' },
      { label: 'Jazyky', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Kniha poznania', value: '37 zvierat a keltských bytostí · 10 symbolov' },
      { label: 'Hudba', value: '12 originálnych keltských ambientných skladieb' },
      { label: 'Prístupnosť', value: 'Režim Znížiť pohyb a nezávislá hlasitosť hudby a zvukov' },
      { label: 'Engine', value: 'Godot 4' },
    ],
    privacyTitle: 'Ochrana súkromia',
    privacySummary: 'DruidMatch nezbiera žiadne osobné údaje, neobsahuje reklamné ani analytické nástroje a postup ukladá výhradne lokálne v tvojom zariadení.',
    privacyLinkLabel: 'Prečítať Zásady ochrany súkromia (EN) →',
    gallery: makeGallery('sk', [
      'Nemeton — Hranie levelu',
      'Gwynfyd — Tvarovaná plocha a mráz',
      'Awen — Ogamové kamene a koreňové blokády',
      'Poďakovanie zvierat po každom leveli',
      'Kniha poznania — Havran',
      'Brána do sveta Gwynfyd',
      'Nemeton — Mapa posvätného hája',
      'Tri keltské svety',
      'Kniha poznania — Symbol Awen',
      '10 jazykov na jednej obrazovke',
      'DruidMatch — Úvodná obrazovka',
    ]),
  },

  cs: {
    metaTitle: 'DruidMatch — Pokojná keltská Match-3 hra pro Android',
    metaDescription:
      'Spojuj lesní symboly, obnov posvátné prameny, staré kořenové mosty a kamenné kruhy ve 108 levelech napříč třemi keltskými světy. Bez reklam a bez časovačů.',
    subtitle: 'Obnov tři keltské světy · Match-3 hádanky',
    developer: 'Paul Creos',
    tags: ['Logická', 'Match-3', 'Offline', 'Bez reklam', 'Pro jednoho hráče'],
    ctaPrimary: 'Stáhnout na Google Play',
    ctaComingSoon: 'Již brzy na Google Play',
    ctaHint: '72 levelů zcela zdarma · Volitelné jednorázové odemčení 3. světa (Awen)',
    stats: [
      { value: '108', label: 'Levelů k obnovení' },
      { value: '3', label: 'Keltské světy' },
      { value: '0', label: 'Reklam a časovačů' },
      { value: '10', label: 'Jazyků' },
    ],
    galleryTitle: 'Záběry přímo ze hry',
    galleryNote: 'Zachyceno přímo ze hry. Kliknutím na libovolný snímek ho zvětšíš.',
    trailerTitle: 'Ukázka ze hry',
    trailerPlaceholder: 'Video ze hry i originální keltský soundtrack připravujeme na YouTube.',
    aboutTitle: 'O hře',
    aboutLead: 'Pokojná keltská hra na odpočinek a uvolnění.',
    aboutParagraphs: [
      'Vyměňuj listy, lesní plody, bylinky, pírka a ogamové kameny a sbírej to, co krajina potřebuje. Ve třech keltských světech obnovuješ zanedbané prameny, čistíš mechem zarostlé kořenové mosty, prorážíš mráz i dvojité blokády a probouzíš kamenné kruhy — bez reklam, bez odpočtu a bez energie.',
      'Spojením čtyř symbolů vytvoříš řádkovou či sloupcovou runu, spojením pěti duhovou jiskru a hru můžeš kdykoli přerušit. Po každém levelu ti poděkuje lesní zvíře nebo keltská bytost a odemkne se v tvé Knize poznání.',
    ],
    pillarsTitle: 'Náš slib pokojné hry',
    pillars: [
      { title: 'Žádné reklamy ani časovače', body: 'Bez vyskakovacích oken, bez energie, bez nucených denních sérií a bez pay-to-win.' },
      { title: 'Férová a jasná cena', body: 'Nemeton a Gwynfyd (72 levelů) jsou zdarma. Awen (36 levelů) je jedno volitelné jednorázové odemčení.' },
      { title: '100 % offline a v soukromí', body: 'Hraj kdekoli bez internetu. Celý postup zůstává výhradně v tvém zařízení.' },
      { title: 'Jemná zvuková kulisa', body: 'Dvanáct originálních keltských ambientních skladeb a přírodní zvuky s nezávislým ovládáním hlasitosti.' },
    ],
    worldsTitle: 'Tři keltské světy',
    worlds: [
      { name: 'I. Nemeton', subtitle: 'Posvátný háj · 36 levelů', access: 'Zdarma', description: 'Obnov zanedbané prameny, mýtiny a mechové stezky a odemkni si první společníky v Knize poznání.', image: '/images/games/druidmatch/forest_grove.png' },
      { name: 'II. Gwynfyd', subtitle: 'Zimní kruh · 36 levelů', access: 'Zdarma', description: 'Vydej se do mrazem dotčených mýtin s tvarovanými plochami, ledovými zábranami a starými kořenovými mosty.', image: '/images/games/druidmatch/winter_bg.png' },
      { name: 'III. Awen', subtitle: 'Kruh ogamových kamenů · 36 levelů', access: 'Jednorázové odemčení', description: 'Probuď ogamové kameny přes mechová, zmrzlá i dvojitě zamčená pole až k závěru putování třemi světy.', image: '/images/games/druidmatch/ogham_bg.png' },
    ],
    modesTitle: 'Dva herní režimy',
    modes: [
      { name: 'Relax', tag: 'Neomezené tahy', body: 'Hraj bez tlaku s neomezenými nápovědami a mícháním zdarma.' },
      { name: 'Strategie', tag: 'Limit tahů · Bez stopek', body: 'Promyšlená logická výzva s omezeným počtem tahů a samostatným postupem, stále bez časového stresu.' },
    ],
    detailsTitle: 'Podrobnosti',
    details: [
      { label: 'Platforma', value: 'Android (iOS později)' },
      { label: 'Jazyky', value: 'EN, GA, ES, PT, DE, FR, IT, PL, SK, CS (10)' },
      { label: 'Kniha poznání', value: '37 zvířat a keltských bytostí · 10 symbolů' },
      { label: 'Hudba', value: '12 originálních keltských ambientních skladeb' },
      { label: 'Přístupnost', value: 'Režim Snížit pohyb a nezávislá hlasitost hudby a zvuků' },
      { label: 'Engine', value: 'Godot 4' },
    ],
    privacyTitle: 'Ochrana soukromí',
    privacySummary: 'DruidMatch nesbírá žádné osobní údaje, neobsahuje reklamní ani analytické nástroje a postup ukládá výhradně lokálně v tvém zařízení.',
    privacyLinkLabel: 'Přečíst Zásady ochrany soukromí (EN) →',
    gallery: makeGallery('en', [
      'Nemeton — Hraní levelu',
      'Gwynfyd — Tvarovaná plocha a mráz',
      'Awen — Ogamové kameny a kořenové blokády',
      'Poděkování zvířat po každém levelu',
      'Kniha poznání — Havran',
      'Brána do světa Gwynfyd',
      'Nemeton — Mapa posvátného háje',
      'Tři keltské světy',
      'Kniha poznání — Symbol Awen',
      '10 jazyků na jedné obrazovce',
      'DruidMatch — Úvodní obrazovka',
    ]),
  },
};
