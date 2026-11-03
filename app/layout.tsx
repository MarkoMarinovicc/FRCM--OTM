import type { Metadata, Viewport } from 'next';
import { Syne, Poppins } from 'next/font/google';
import { site } from '@/lib/site';
import { systems } from '@/lib/systems';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import './layout.css';

const syne = Syne({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-syne-var',
});

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-poppins-var',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    'FRCM',
    'FRCM ojačanje',
    'FRCM sustav',
    'potresna obnova',
    'obnova nakon potresa',
    'samoobnova',
    'ojačanje zidova',
    'konstrukcijska obnova',
    'seizmičko ojačanje',
    'obnova kuće Sisak',
    'obnova kuće Zagreb',
    'Petrinja obnova',
    'ojačanje ziđa',
    'potresna otpornost',
    'protupotresno ojačanje',
    'CRM ojačanje',
    'armirani torkret',
    'torkretiranje',
    'sidra od vlakana',
    'injektiranje ziđa',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: site.url,
    siteName: site.brand,
    title: site.title,
    description: site.description,
    images: [{ url: '/images/og-cover.svg', width: 1200, height: 630, alt: 'FRCM ojačanje zidova — OTM' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/images/og-cover.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  category: 'construction',
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  image: `${site.url}/images/og-cover.svg`,
  description: site.description,
  telephone: site.phonePrimaryE164,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
  knowsAbout: [
    'FRCM ojačanje',
    'CRM ojačanje',
    'Armirani torkret',
    'Sidra od vlakana',
    'Injektiranje ziđa',
    'Potresna obnova',
    'Konstrukcijsko ojačanje ziđa',
    'Seizmičko ojačanje',
    'Samoobnova',
  ],
  sameAs: [site.social.facebook, site.social.instagram, site.social.linkedin, site.mainSiteUrl],
  makesOffer: systems.map((s) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: s.name,
      description: s.text,
      serviceType: 'Protupotresno ojačanje konstrukcija',
      areaServed: 'Sisak, Zagreb, Petrinja, Hrvatska',
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr" className={`${syne.variable} ${poppins.variable}`}>
      <body>
        <a href="#main" className="skip-link">Preskoči na sadržaj</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
