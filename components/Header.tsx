'use client';

import Link from 'next/link';
import { useState } from 'react';
import { site } from '@/lib/site';
import { IconPhone } from './icons';

const nav = [
  { href: '/#frcm', label: 'Što je FRCM' },
  { href: '/#sustavi', label: 'Sustavi' },
  { href: '/#radovi', label: 'Radovi' },
  { href: '/#proces', label: 'Proces' },
  { href: '/#obnova', label: 'Obnova' },
  { href: '/blog', label: 'Blog' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand" aria-label={`${site.name} — početna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-otm.png" alt={site.name} className="brand__logo" width={140} height={101} />
        </Link>

        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Glavna navigacija">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <a className="site-nav__phone" href={`tel:${site.phonePrimaryE164}`}>
            <IconPhone /> {site.phonePrimary}
          </a>
        </nav>

        <button
          className="site-header__burger"
          aria-label="Otvori izbornik"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
