export type GameLang = 'en' | 'sk';

export const NEMETON_LINKS = {
  /** Replace with the live Steam Store URL once the Steam page is published. */
  steamUrl: '',
};

export interface NemetonCopy {
  metaTitle: string;
  metaDescription: string;
  breadcrumbGames: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  meta: { label: string; value: string }[];
  tagsLabel: string;
  tags: string[];
  ctaTitle: string;
  ctaBody: string;
  ctaLive: string;
  ctaSoon: string;
  aboutHeading: string;
  aboutLead: string;
  aboutParagraphs: string[];
  whatHeading: string;
  loop: { title: string; body: string }[];
  wheelHeading: string;
  wheelIntro: string;
  festivals: { name: string; season: string; color: string }[];
  companionHeading: string;
  companionBody: string;
  featuresHeading: string;
  features: string[];
  languagesHeading: string;
  languagesNote: string;
  langColLanguage: string;
  langColText: string;
  langColAudio: string;
  languages: string[];
  sameWorldHeading: string;
  sameWorldNote: string;
  sameWorldLink: string;
  sameWorldHref: string;
  slides: { src: string; caption: string }[];
}

export const NEMETON_COPY: Record<GameLang, NemetonCopy> = {
  en: {
    metaTitle: 'Nemeton: Eight Colours of Mist — Steam Narrative Puzzle by Paul Creos',
    metaDescription:
      'Return to a mist-bound druid’s house, listen to villagers and spirits, brew remedies in your cauldron, and bring back eight colours across the Wheel of the Year.',
    breadcrumbGames: 'All Games',
    title: 'Nemeton: Eight Colours of Mist',
    subtitle: 'Calm Narrative Herbalist Puzzle',
    shortDesc:
      'You return with a golden acorn to an empty druid’s house and a sacred grove drained of colour. Answer requests at your door, by raven, and in the mirror, brew woodland remedies in your cauldron, and restore eight colours across the Wheel of the Year — with no timers and no game over.',
    meta: [
      { label: 'Release', value: 'Coming Soon on Steam' },
      { label: 'Demo', value: 'Free Chapter I (Samhain · ~15–20 min)' },
      { label: 'Full Game', value: '~2 hours · Single complete story' },
      { label: 'Developer', value: 'Paul Creos' },
    ],
    tagsLabel: 'Tags',
    tags: ['Narrative Puzzle', 'Cozy', 'Atmospheric', 'Celtic', 'Alchemy', 'Singleplayer', 'No Timers'],
    ctaTitle: 'Play the Samhain Demo on Steam',
    ctaBody:
      'Experience the opening chapter (~15–20 minutes) for free: light the hearth, welcome an animal companion, and brew your first remedies.',
    ctaLive: 'View on Steam →',
    ctaSoon: 'Steam Page Coming Soon',
    aboutHeading: 'About This Game',
    aboutLead: 'The grove did not fall to a curse — it faded from giving without rest.',
    aboutParagraphs: [
      'A year ago, the old druid Myrddin sent his apprentice into the forest to find a golden acorn. When you return, the house stands empty and the valley lies grey in the mist. Beside the torn Book of Knowledge rests a single note: “Find the pages, and you will find me.”',
      'Step into the quiet rhythm of the druid’s house. Time moves only when you choose to sleep. Nothing rushes you, and no wrong mixture ever ends the game — every choice gently shapes how the villagers respond and how the grove recovers.',
    ],
    whatHeading: 'What You Do',
    loop: [
      {
        title: '1. Listen to Requests',
        body: 'Villagers knock at your door, a raven brings scrolls from afar, shy visitors leave silent tokens on the threshold, woodland animals appear at the window, and the mirror reveals visions of Morrígan and Áine.',
      },
      {
        title: '2. Piece Together the Book',
        body: 'Visitors describe their troubles in their own words, never by recipe name. Study drawings, symbols, and torn notes in the Book of Knowledge to understand what each request truly needs.',
      },
      {
        title: '3. Gather & Brew in the Cauldron',
        body: 'Collect seasonal herbs from the grove, crush hard ingredients in the mortar or steep them overnight, and combine fairy-tale qualities — Stillness, Awakening, Cleansing, Bond, Warmth, and Clarity — by stirring sunwise or widdershins in the cauldron.',
      },
      {
        title: '4. Return the Eight Colours',
        body: 'At Samhain the world is mist-grey save for hearthfire and the glow of your cauldron. Each festival you heal breathes one colour of the Wheel of the Year back into the house and the valley beyond the window.',
      },
    ],
    wheelHeading: 'Eight Festivals, Eight Colours',
    wheelIntro:
      'From Samhain to Samhain, each chapter brings a new season, opens new corners of the house (cellar, attic, mirror), and restores one colour to the world:',
    festivals: [
      { name: 'Samhain', season: 'Opening · Demo', color: '#D4762A' },
      { name: 'Alban Arthan', season: 'Winter Solstice', color: '#2F6B5B' },
      { name: 'Imbolc', season: 'First Stirring', color: '#6DAEC9' },
      { name: 'Alban Eilir', season: 'Spring Equinox', color: '#74A65B' },
      { name: 'Beltane', season: 'Fire & Vitality', color: '#B8362C' },
      { name: 'Alban Hefin', season: 'Summer Solstice', color: '#DBA832' },
      { name: 'Lughnasadh', season: 'First Harvest', color: '#4F4A8C' },
      { name: 'Alban Elfed', season: 'Autumn Equinox', color: '#8A4B2A' },
    ],
    companionHeading: 'A Quiet Companion & Gentle Soundscape',
    companionBody:
      'On the darkest night of Samhain, an animal companion scratches at the door — a dog or cat you can name yourself — staying by your hearth throughout the year. There is no spoken voice acting: all voices and thoughts appear in subtitles, accompanied by soft ASMR sounds of firelight, rain, bubbling water, crushed herbs, and turning parchment, with minimalist music at key moments.',
    featuresHeading: 'Game Features',
    features: [
      'Single-player',
      'No timers & no game over',
      'Steam Deck friendly (16:9 / 16:10)',
      'Subtitles & ASMR soundscapes',
      'Free Samhain demo (~15–20 min)',
      'Complete story (~2 hours)',
    ],
    languagesHeading: 'Languages',
    languagesNote: 'Interface & subtitles (no spoken dialogue — ASMR & music)',
    langColLanguage: 'Language',
    langColText: 'Text',
    langColAudio: 'Audio',
    languages: [
      'English',
      'Slovak',
      'Czech',
      'German',
      'French',
      'Spanish',
      'Asian languages (planned)',
    ],
    sameWorldHeading: 'Same World',
    sameWorldNote: 'Looking for a calm Celtic Match-3 puzzle on Android set in the same world of Nemeton?',
    sameWorldLink: 'Explore DruidMatch →',
    sameWorldHref: '/games/druidmatch',
    slides: [
      {
        src: '/images/games/osem-farieb-hmly/screen_dirty_room.jpg',
        caption: 'First step inside — open door, cobwebs, cold hearth, and a house waiting to be tended.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_cauldron.jpg',
        caption: 'Brew woodland remedies in the cauldron by combining qualities and stirring sunwise or widdershins.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_intro_walk.jpg',
        caption: 'Intro — The apprentice walks back through the misty woods carrying the golden acorn.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_room.jpg',
        caption: 'The druid’s house at Samhain once the hearthfire and candle bring back the first warmth.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_book_cluadann.jpg',
        caption: 'Inside the Book of Knowledge — notes and the drawing of the Cluadann stone circle.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_mirror.jpg',
        caption: 'Look into the misty grey mirror for visions, signs, and conversations with Morrígan and Áine.',
      },
      {
        src: '/images/games/osem-farieb-hmly/cover.jpg',
        caption: 'Arriving at the quiet druid’s house in the mist-bound grove of Nemeton.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_title.jpg',
        caption: 'Title screen — the eight-colour knotwork gradually comes alive as the year unfolds.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_outside.jpg',
        caption: 'Step outside the druid’s house to the stone well and the misty path toward the standing stones.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_book.jpg',
        caption: 'Piece together torn pages of the Book of Knowledge to decipher requests and combinations.',
      },
    ],
  },

  sk: {
    metaTitle: 'Nemeton: Osem farieb hmly — Príbehová hra na Steam od Paul Creos',
    metaDescription:
      'Vráť sa do opusteného Druidovho domu v zahmlenom Nemetone, čítaj prosby dedinčanov a duchov, var elixíry v kotlíku a vráť svetu osem farieb Kolesa roka.',
    breadcrumbGames: 'Všetky hry',
    title: 'Nemeton: Osem farieb hmly',
    subtitle: 'Pokojná príbehová bylinkárska hádanková hra',
    shortDesc:
      'Vraciaš sa so zlatým žaluďom do prázdneho Druidovho domu a posvätného hája, ktorý stratil farby. Rieš prosby za dverami, od havrana aj v zrkadle, var lesné prípravky v kotlíku a postupne vráť osem farieb Kolesa roka — bez časovačov a bez game over.',
    meta: [
      { label: 'Vydanie', value: 'Už čoskoro na Steame' },
      { label: 'Demo', value: 'Bezplatná 1. kapitola (Samhain · ~15–20 min)' },
      { label: 'Celá hra', value: '~2 hodiny · Jeden ucelený príbeh' },
      { label: 'Autor', value: 'Paul Creos' },
    ],
    tagsLabel: 'Štítky',
    tags: ['Príbehová hádanka', 'Pokojná hra', 'Atmosférická', 'Keltský svet', 'Bylinkárstvo', 'Pre jedného hráča', 'Bez časovačov'],
    ctaTitle: 'Zahraj si demo Samhain na Steame',
    ctaBody:
      'Vyskúšaj si úvodnú kapitolu (~15–20 minút) zadarmo: rozlož oheň v ohnisku, prichýľ zvieracieho spoločníka a uvar svoje prvé prípravky.',
    ctaLive: 'Otvoriť na Steame →',
    ctaSoon: 'Steam stránka už čoskoro',
    aboutHeading: 'O tejto hre',
    aboutLead: 'Háj nepadol pod kliatbou — vybledol, lebo dlho len dával bez odpočinku.',
    aboutParagraphs: [
      'Pred rokom poslal starý druid Myrddin svojho učňa do lesa nájsť zlatý žaluď. Keď sa vrátiš, dom je prázdny a údolie leží sivé v hmle. Pri roztrhanej Knihe Poznania zostal jediný odkaz: „Nájdi strany a nájdeš mňa.“',
      'Vstúp do tichého rytmu Druidovho domu. Čas sa posúva iba vtedy, keď sa rozhodneš ísť spať. Nič ťa neženie a žiadna nesprávna zmes hru neukončí — každá voľba len jemne zmení odozvu ľudí a cestu, ktorou sa háj uzdravuje.',
    ],
    whatHeading: 'Čo v hre robíš',
    loop: [
      {
        title: '1. Načúvaš prosbám',
        body: 'Dedinčania klopú na dvere, havran nosí zvitky z diaľky, hanbliví návštevníci nechávajú na prahu tiché znamenia, zvieratá sa ukazujú za oknom a zrkadlo odkrýva videnia Morrígan a Áine.',
      },
      {
        title: '2. Skladáš Knihu Poznania',
        body: 'Návštevníci opisujú svoje trápenie vlastnými slovami, nikdy nie názvom receptu. Študuj kresby, symboly a nájdené strany v Knihe Poznania, aby si pochopil, čo každá prosba skutočne potrebuje.',
      },
      {
        title: '3. Zbieraš a varíš v kotlíku',
        body: 'Zbieraj sezónne byliny v háji, drť tvrdé suroviny v mažiari alebo ich nechaj cez noc macerovať a spájaj rozprávkové vlastnosti — Ticho, Prebudenie, Očista, Puto, Teplo a Jas — miešaním v smere či proti smeru slnka.',
      },
      {
        title: '4. Vraciaš osem farieb roka',
        body: 'Na Samhain je svet sivý okrem ohňa v krbe a žiary kotlíka. Každý sviatok, ktorý uzdravíš, vdýchne do domu aj do údolia za oknom jednu farbu Kolesa roka.',
      },
    ],
    wheelHeading: 'Osem sviatkov, osem farieb',
    wheelIntro:
      'Od Samhainu do Samhainu prináša každá kapitola nové ročné obdobie, otvára nové zákutia domu (pivnica, pôjd, zrkadlo) a vracia svetu jednu farbu:',
    festivals: [
      { name: 'Samhain', season: 'Úvod · Demo', color: '#D4762A' },
      { name: 'Alban Arthan', season: 'Zimný slnovrat', color: '#2F6B5B' },
      { name: 'Imbolc', season: 'Prvé prúdenie', color: '#6DAEC9' },
      { name: 'Alban Eilir', season: 'Jarná rovnodennosť', color: '#74A65B' },
      { name: 'Beltane', season: 'Oheň a sila života', color: '#B8362C' },
      { name: 'Alban Hefin', season: 'Letný slnovrat', color: '#DBA832' },
      { name: 'Lughnasadh', season: 'Prvá žatva', color: '#4F4A8C' },
      { name: 'Alban Elfed', season: 'Jesenná rovnodennosť', color: '#8A4B2A' },
    ],
    companionHeading: 'Tichý spoločník a jemné ozvučenie',
    companionBody:
      'V najtemnejšiu noc Samhainu zaškrabe na dvere zvierací spoločník — psík alebo mačka, ktorému môžeš dať vlastné meno — a zostane s tebou pri ohni celý rok. Hra nemá dabing: všetky hlasy a myšlienky sa zobrazujú v titulkoch, sprevádzané tichými ASMR zvukmi ohňa, dažďa, bublajúcej vody, drvenia bylín a šušťania pergamenu, s minimalistickou hudbou v kľúčových chvíľach.',
    featuresHeading: 'Vlastnosti hry',
    features: [
      'Pre jedného hráča',
      'Bez časovačov a bez game over',
      'Pripravené pre Steam Deck (16:9 / 16:10)',
      'Titulky a ASMR ozvučenie',
      'Bezplatné demo Samhain (~15–20 min)',
      'Kompletný príbeh (~2 hodiny)',
    ],
    languagesHeading: 'Jazyky',
    languagesNote: 'Rozhranie a titulky (bez dabingu — ASMR a hudba)',
    langColLanguage: 'Jazyk',
    langColText: 'Text',
    langColAudio: 'Dabing',
    languages: [
      'Slovenčina',
      'Čeština',
      'Angličtina',
      'Nemčina',
      'Francúzština',
      'Španielčina',
      'Ázijské jazyky (plánované)',
    ],
    sameWorldHeading: 'Ten istý svet',
    sameWorldNote: 'Hľadáš pokojnú keltskú match-3 hru pre Android z toho istého sveta Nemetonu?',
    sameWorldLink: 'Preskúmať DruidMatch →',
    sameWorldHref: '/games/druidmatch/sk',
    slides: [
      {
        src: '/images/games/osem-farieb-hmly/screen_dirty_room.jpg',
        caption: 'Prvý vstup do domu — otvorené dvere, pavučiny, studené ohnisko a opustená izba.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_cauldron.jpg',
        caption: 'Varenie lesných prípravkov v kotlíku spájaním vlastností a miešaním v smere či proti smeru slnka.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_intro_walk.jpg',
        caption: 'Úvod — Učeň sa vracia zahmleným lesom so zlatým žaluďom v ruke.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_room.jpg',
        caption: 'Druidov dom na Samhain po rozložení ohňa a zapálení sviečky.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_book_cluadann.jpg',
        caption: 'V Knihe Poznania — zápisky a kresba kamenného kruhu na Cluadanne.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_mirror.jpg',
        caption: 'Pohľad do sivého zahmleného zrkadla so znameniami a rozhovormi s Morrígan a Áine.',
      },
      {
        src: '/images/games/osem-farieb-hmly/cover.jpg',
        caption: 'Príchod k tichému Druidovmu domu v zahmlenom háji Nemeton.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_title.jpg',
        caption: 'Titulná obrazovka — pletenec ôsmich farieb postupne ožíva spolu s príbehom.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_outside.jpg',
        caption: 'Pred Druidovým domom pri studni a ceste smerom ku kamennému kruhu v hmle.',
      },
      {
        src: '/images/games/osem-farieb-hmly/screen_book.jpg',
        caption: 'Skladanie stratených strán Knihy Poznania pri lúštení prosieb a vlastností surovín.',
      },
    ],
  },
};
