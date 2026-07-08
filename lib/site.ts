/**
 * Središnja konfiguracija stranice.
 * Sve podatke o tvrtki mijenjajte OVDJE — koriste se u SEO metapodacima,
 * strukturiranim podacima (JSON-LD), zaglavlju, podnožju i kontaktu.
 */

export const site = {
  // Kanonski URL nove stranice. Promijenite ako se poddomena razlikuje.
  url: 'https://frcm.otm-solutions-gradnja.com',

  name: 'OTM-Solutions Gradnja',
  brand: 'OTM FRCM',
  legalName: 'OTM-Solutions Gradnja',

  // Glavni SEO naslov i opis (početna stranica)
  title: 'FRCM ojačanje zidova — potresna obnova kuća | Sisak i Zagreb',
  description:
    'FRCM sustav za konstrukcijsko ojačanje i potresnu obnovu zidanih kuća. ' +
    'Vrhunska tehnika obnove i samoobnove nakon potresa na području Siska i Zagreba. ' +
    'Tanko, paropropusno, kompatibilno sa ziđem — bez rušenja.',

  // Kontakt
  phonePrimary: '098 169 9568',
  phoneSecondary: '095 378 0215',
  phonePrimaryE164: '+385981699568',
  phoneSecondaryE164: '+385953780215',
  email: 'info@otm-solutions-gradnja.com',

  // Sjedište / područje rada
  city: 'Zagreb',
  region: 'Grad Zagreb',
  country: 'HR',
  areaServed: [
    'Zagreb',
    'Zagrebačka županija',
    'Sisak',
    'Sisačko-moslavačka županija',
    'Petrinja',
    'Glina',
  ],

  // Društvene mreže (dopunite pravim URL-ovima)
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
  },

  // Poveznica na glavnu (postojeću) stranicu tvrtke
  mainSiteUrl: 'https://otm-solutions-gradnja.com',

  locale: 'hr_HR',
  themeColor: '#16324b',
} as const;

export type Site = typeof site;
