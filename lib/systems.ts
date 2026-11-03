/**
 * Sustavi protupotresnog ojačanja koje izvodimo i fotografije s naših gradilišta.
 * Fotografije se obrađuju skriptom scripts/obrada-fotografija.mjs (izvornici u fotografije-s-terena/).
 */

export type StrengtheningSystem = {
  id: string;
  tag: string;
  name: string;
  fullName: string;
  text: string;
  points: string[];
  more?: { href: string; label: string };
};

export const systems: StrengtheningSystem[] = [
  {
    id: 'sustav-frcm',
    tag: 'FRCM',
    name: 'FRCM ojačanje',
    fullName: 'Fabric Reinforced Cementitious Matrix — mrežica od vlakana u mineralnom mortu',
    text: 'Mrežica od karbonskih, staklenih ili bazaltnih vlakana utiskuje se između dva tanka sloja mineralnog morta. Najtanje i najlakše ojačanje: zid i dalje diše, a konstrukcija gotovo ne dobiva dodatnu masu.',
    points: ['Sloj debljine ~10–15 mm', 'Opečni i kameni zidovi, svodovi i stupovi', 'Kompatibilan sa starim vapnenim mortom'],
    more: { href: '/#frcm', label: 'Više o FRCM-u' },
  },
  {
    id: 'sustav-crm',
    tag: 'CRM',
    name: 'CRM ojačanje',
    fullName: 'Composite Reinforced Mortar — mort armiran kompozitnom mrežom',
    text: 'Kruta mreža od staklenih vlakana impregniranih smolom (GFRP) pričvršćuje se konektorima za zid i utapa u sloj strukturnog morta. Daje veće povećanje nosivosti od tankih sustava, a mreža ne hrđa.',
    points: ['Sloj obično 3–5 cm', 'Posebno prikladan za kameno i mješovito ziđe', 'Kod obostranog ojačanja konektori spajaju obje strane zida'],
  },
  {
    id: 'sustav-torkret',
    tag: 'Torkret',
    name: 'Armirani torkret',
    fullName: 'Mlazni beton na armaturnoj mreži (HRN EN 14487)',
    text: 'Beton se mlazom, pod tlakom zraka, nanosi na armaturnu mrežu usidrenu u zid — bez oplate. Najveće povećanje nosivosti i krutosti, za jako oštećene zidove i betonske konstrukcije.',
    points: ['Sloj obično od 5 cm naviše', 'Jednostrano ili obostrano ojačanje', 'Sanacija betonskih zidova, stupova i ploča'],
  },
  {
    id: 'sustav-sidra',
    tag: 'Sidra',
    name: 'Lepezasta sidra od vlakana',
    fullName: 'Konektori od vlakana s lepezastim završetkom — „cvjetovi" na zidu',
    text: 'Snop visokočvrstih vlakana uvlači se u izbušenu i injektiranu rupu, a slobodni kraj lepezasto se raširi po zidu i spoji sa slojem ojačanja. Sidra drže ojačanje na zidu i povezuju zid u jednu cjelinu.',
    points: ['Sprječavaju odvajanje sloja ojačanja', 'Spajaju obje strane zida, zid sa stropom i susjednim zidom', 'Ugrađuju se uz FRCM i CRM, prema projektu'],
    more: { href: '/#sidra', label: 'Kako se ugrađuju' },
  },
  {
    id: 'sustav-injektiranje',
    tag: 'Injektiranje',
    name: 'Injektiranje ziđa i pukotina',
    fullName: 'Konsolidacijsko injektiranje — ispuna pukotina i šupljina u zidu',
    text: 'Kroz cjevčice ugrađene u izbušene rupe u zid se pod niskim tlakom utiskuje injekcijska smjesa na bazi vapna ili cementa. Ispunjava pukotine, šupljine i isprane sljubnice, pa zid ponovno nosi kao cjelina.',
    points: ['Vraća kontinuitet ispucalom ziđu', 'Najčešće se izvodi prije ojačanja mrežom', 'Smjesa se bira prema vrsti ziđa i morta'],
  },
];

export type FieldPhoto = { src: string; width: number; height: number; alt: string; caption: string };

const portrait = { width: 1200, height: 1500 };

/** Lepezasta sidra — sekcija #sidra. */
export const anchorPhotos = {
  wall: {
    src: '/images/radovi/sidra-od-vlakana-zid.jpg',
    ...portrait,
    alt: 'Lepezasta sidra od vlakana na zidu stubišta — vlakna raširena u krug poput cvjetova preko sloja morta',
    caption: 'Lepezasta sidra na zidu stubišta, prije završnog sloja',
  },
  detail: {
    src: '/images/radovi/sidro-od-vlakana-detalj.jpg',
    width: 900,
    height: 900,
    alt: 'Detalj sidra od vlakana: snop vlakana izlazi iz rupe u zidu i zrakasto se širi po mortu',
    caption: 'Detalj: vlakna se iz rupe zrakasto šire po zidu',
  },
} satisfies Record<string, FieldPhoto>;

/** Galerija „S terena" — po temama; unutar teme redoslijed prati tijek radova. */
export type PhotoTopic = 'priprema' | 'mrezica' | 'sidra';

export const photoTopics: Record<PhotoTopic, { title: string; lead: string }> = {
  priprema: {
    title: 'Priprema podloge',
    lead: 'Uklanjanje žbuke do zdravog ziđa, sanacija sljubnica i zaštita prostora — jednako kod svih sustava ojačanja.',
  },
  mrezica: {
    title: 'Mrežica od vlakana i mort',
    lead: 'Mrežica se utiskuje u svjež prvi sloj morta, uvodi u špalete i preklapa, a završni sloj je potpuno prekriva.',
  },
  sidra: {
    title: 'Sidra na našim gradilištima',
    lead: 'Od snopova vlakana pripremljenih za ugradnju do sidara raširenih po zidu, prije završnog sloja.',
  },
};

export const fieldPhotos: (FieldPhoto & { topic: PhotoTopic })[] = [
  // Priprema podloge
  {
    topic: 'priprema',
    src: '/images/radovi/zid-ociscen-do-opeke.jpg',
    ...portrait,
    alt: 'Zid stubišta od pune opeke nakon uklanjanja stare žbuke',
    caption: 'Stara žbuka uklonjena do zdravog ziđa',
  },
  {
    topic: 'priprema',
    src: '/images/radovi/zid-ociscen-oprema-zasticena.jpg',
    ...portrait,
    alt: 'Zid stubišta od opeke očišćen od žbuke, poštanski sandučići zaštićeni folijom',
    caption: 'Zid očišćen do opeke, oprema zaštićena folijom',
  },
  {
    topic: 'priprema',
    src: '/images/radovi/stubiste-zastita-folijom.jpg',
    ...portrait,
    alt: 'Stubište s gazištima i ogradom zaštićenima folijom, uz zid od opeke i skelu',
    caption: 'Stubište zaštićeno folijom prije radova',
  },
  {
    topic: 'priprema',
    src: '/images/radovi/stubiste-skela-cijelom-visinom.jpg',
    ...portrait,
    alt: 'Skela uz zid stubišta od opeke kroz više katova',
    caption: 'Skela uz zid stubišta cijelom visinom',
  },
  {
    topic: 'priprema',
    src: '/images/radovi/stubiste-skela-priprema.jpg',
    ...portrait,
    alt: 'Visoki zid stubišta od opeke sa skelom i ljestvama tijekom pripreme podloge',
    caption: 'Zid stubišta u pripremi — rad sa skele',
  },
  {
    topic: 'priprema',
    src: '/images/radovi/sanacija-sljubnica.jpg',
    ...portrait,
    alt: 'Zid od opeke sa saniranim sljubnicama, pripremljen za ojačanje',
    caption: 'Sanirane sljubnice — podloga spremna za ojačanje',
  },
  {
    topic: 'priprema',
    src: '/images/radovi/sljubnice-vanjski-zid.jpg',
    width: 1124,
    height: 1405,
    alt: 'Vanjski zid od opeke s popunjenim sljubnicama uz podrumski prozor',
    caption: 'Sljubnice vanjskog zida popunjene mortom',
  },
  // Mrežica od vlakana i mort
  {
    topic: 'mrezica',
    src: '/images/radovi/frcm-mrezica-na-prvi-sloj-morta.jpg',
    ...portrait,
    alt: 'Radnik polaže narančastu mrežicu od vlakana na svjež prvi sloj morta',
    caption: 'Mrežica od vlakana polaže se u svjež prvi sloj morta',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/frcm-mrezica-utiskivanje.jpg',
    ...portrait,
    alt: 'Mrežica od vlakana utiskuje se gladilicom u mort uz već prekriveni dio zida',
    caption: 'Mrežica se utiskuje u mort po cijeloj plohi',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/mrezica-prvi-sloj-procelje.jpg',
    width: 1026,
    height: 1282,
    alt: 'Tamna mrežica od vlakana utisnuta u prvi sloj morta na pročelju od opeke',
    caption: 'Pročelje — mrežica utisnuta u prvi sloj morta',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/mrezica-u-mortu-procelje.jpg',
    width: 1100,
    height: 1375,
    alt: 'Pročelje od opeke s nanesenim slojem morta; uz gornji rub mrežica od vlakana izlazi iz morta',
    caption: 'Rub mrežice ostaje slobodan za preklop sa sljedećom trakom',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/frcm-unutarnji-zid.jpg',
    ...portrait,
    alt: 'Unutarnji zid s tamnom mrežicom od vlakana utisnutom u sloj morta, od poda do stropa',
    caption: 'Unutarnji zid — mrežica utisnuta u mort od poda do stropa',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/mrezica-spalete-prozora.jpg',
    width: 1080,
    height: 1350,
    alt: 'Pročelje prekriveno mortom; oko prozora mrežica od vlakana uvedena u špaletu',
    caption: 'Mrežica uvedena i u špalete prozora',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/zavrsni-sloj-morta.jpg',
    ...portrait,
    alt: 'Radnik na skeli u stubištu nanosi završni sloj morta preko mrežice',
    caption: 'Završni sloj morta prekriva mrežicu',
  },
  {
    topic: 'mrezica',
    src: '/images/radovi/vanjski-zid-sloj-ojacanja.jpg',
    ...portrait,
    alt: 'Ugao kuće sa skelom nakon nanošenja sloja ojačanja na vanjske zidove',
    caption: 'Vanjski zidovi nakon nanošenja sloja ojačanja',
  },
  // Lepezasta sidra (uz par fotografija u sekciji #sidra)
  {
    topic: 'sidra',
    src: '/images/radovi/sidra-snopovi-vlakana.jpg',
    ...portrait,
    alt: 'Pripremljeni snopovi vlakana za sidra obješeni na ogradu ispred zida s već ugrađenim sidrima',
    caption: 'Snopovi vlakana pripremljeni za ugradnju',
  },
  {
    topic: 'sidra',
    src: '/images/radovi/sidra-stubiste.jpg',
    width: 1080,
    height: 1350,
    alt: 'Lepezasta sidra od vlakana na zidu stubišta',
    caption: 'Sidra na zidu stubišta',
  },
  {
    topic: 'sidra',
    src: '/images/radovi/sidra-vanjski-zid.jpg',
    width: 1026,
    height: 1282,
    alt: 'Lepezasta sidra od vlakana na vanjskom zidu, raširena preko sloja morta',
    caption: 'Sidra na vanjskom zidu',
  },
  {
    topic: 'sidra',
    src: '/images/radovi/sidro-detalj-procelje.jpg',
    width: 1026,
    height: 1282,
    alt: 'Detalj lepezastog sidra: vlakna zrakasto raširena po zidu i posuta pijeskom',
    caption: 'Detalj — vlakna raširena i posuta pijeskom radi boljeg prianjanja',
  },
];

export function photosByTopic(topic: PhotoTopic) {
  return fieldPhotos.filter((p) => p.topic === topic);
}
