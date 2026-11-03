import Link from 'next/link';
import { site } from '@/lib/site';
import { IconPhone, IconMail, IconPin } from './icons';

export default function Footer() {
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-otm.png" alt={site.name} className="site-footer__logo" width={190} height={137} />
          <p className="site-footer__tag">
            Protupotresno ojačanje zidanih kuća — FRCM, CRM, armirani torkret,
            sidra od vlakana i injektiranje. Sisak · Petrinja · Zagreb.
          </p>
          <a className="site-footer__main" href={site.mainSiteUrl} target="_blank" rel="noopener">
            Glavna stranica tvrtke →
          </a>
        </div>

        <div>
          <h4>Navigacija</h4>
          <ul>
            <li><Link href="/#frcm">Što je FRCM</Link></li>
            <li><Link href="/#sustavi">Sustavi ojačanja</Link></li>
            <li><Link href="/#radovi">Naši radovi</Link></li>
            <li><Link href="/#proces">Proces ugradnje</Link></li>
            <li><Link href="/#obnova">Potresna obnova</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4>Područje rada</h4>
          <ul>
            <li>Sisak i Sisačko-moslavačka ž.</li>
            <li>Petrinja · Glina</li>
            <li>Zagreb i Zagrebačka ž.</li>
          </ul>
        </div>

        <div>
          <h4>Kontakt</h4>
          <ul className="site-footer__contact">
            <li><IconPhone /> <a href={`tel:${site.phonePrimaryE164}`}>{site.phonePrimary}</a></li>
            <li><IconPhone /> <a href={`tel:${site.phoneSecondaryE164}`}>{site.phoneSecondary}</a></li>
            <li><IconMail /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><IconPin /> {site.city}, Hrvatska</li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>© {year} {site.legalName}. Sva prava pridržana.</span>
        <span>Projektiranje · Izgradnja · Obnova</span>
      </div>
    </footer>
  );
}
