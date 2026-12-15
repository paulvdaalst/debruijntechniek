export const bedrijf = {
  naam: 'MB Techniek',
  telefoon: '073 - 208 91 94',
  tel: 'tel:0732089194',
  adres: ['Jan Pieterszoon Coenstraat 7', "5223 VN 's-Hertogenbosch"],
  kvk: '90527445',
  werkgebied: "ca. 100 km rond 's-Hertogenbosch",
};

export type MenuItem = { titel: string; sub: string; href: string; ontbreekt?: boolean };
export type Menu = { id: string; label: string; items: MenuItem[] };

/* Navigatie volgens canvas "Navigatie" (Paul, 15-12-2026, voorlopig). */
export const menus: Menu[] = [
  {
    id: 'voor-wie',
    label: 'Voor wie',
    items: [
      { titel: 'Monumenten en kerken', sub: 'Kerken, torens, kastelen, rijksmonumenten', href: '/monumenten-en-kerken/' },
      { titel: 'Woningen', sub: "Rieten kap, villa's, waardevol vastgoed", href: '/woningen/' },
      { titel: 'Bedrijven', sub: 'Industrie, kantoren, agrarisch', href: '/bedrijven/' },
    ],
  },
  {
    id: 'diensten',
    label: 'Diensten',
    items: [
      { titel: 'Keuring', sub: 'Meten en rapport', href: '/keuring/' },
      { titel: 'Aanleg en herstel', sub: 'Ontwerp, tekening, uitvoering', href: '/aanleg-en-herstel/' },
      { titel: 'Onderhoud en inspectiecontract', sub: 'Vaste keuringen, ook voor meerdere gebouwen', href: '/onderhoud/' },
      { titel: 'Risicoanalyse', sub: 'Is beveiliging nodig? Wij rekenen het uit', href: '/risicoanalyse/' },
      { titel: 'Zonnepanelen gelegd?', sub: 'Controle na plaatsing', href: '/zonnepanelen/' },
      { titel: 'Normen uitgelegd', sub: 'Welke regels gelden, en hoeveel bescherming nodig is', href: '/normen/' },
    ],
  },
  {
    id: 'projecten',
    label: 'Projecten',
    items: [
      { titel: 'Sint-Janskathedraal', sub: "Monument · 's-Hertogenbosch", href: '/projecten/sint-janskathedraal/' },
      { titel: 'Kasteel Henkenshage', sub: 'Monument · kasteel', href: '/projecten/kasteel-henkenshage/' },
      { titel: 'Kapel Biezenmortel', sub: 'Monument · Biezenmortel', href: '/projecten/kapel-biezenmortel/' },
      { titel: 'Kerktoren Buren', sub: 'Monument · Buren', href: '/projecten/kerktoren-buren/' },
      { titel: 'Alle projecten', sub: 'Per doelgroep te filteren', href: '/projecten/' },
    ],
  },
  {
    id: 'meer',
    label: 'Meer',
    items: [
      { titel: 'Over ons', sub: 'Derde generatie, sinds 1961', href: '/over-ons/' },
      { titel: 'Voor vakpartners', sub: 'Architect, rietdekker, pv-installateur', href: '/vakpartners/' },
      { titel: 'Werken bij', sub: 'Vacatures en stageplekken', href: '/werken-bij/' },
      { titel: 'Contact', sub: 'Bellen, mailen, route', href: '/contact/' },
    ],
  },
];

/* Pagina's die in het menu staan maar nog niet gebouwd zijn: krijgen een lege pagina met ONTBREEKT. */
export const gebouwd = new Set(['/', '/monumenten-en-kerken/', '/keuring/']);
export const nogTeBouwen = [
  ...menus.flatMap((m) => m.items).filter((i) => !gebouwd.has(i.href)),
  { titel: 'Privacy', sub: '', href: '/privacy/' },
];
