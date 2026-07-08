# OTM FRCM — landing page + blog

Brza, SEO-optimizirana Next.js stranica posvećena **FRCM tehnici** i **potresnoj obnovi**
(ciljana tržišta: Sisak i Zagreb). Landing page + blog, sve na hrvatskom.

## Pokretanje

```bash
cd frcm
npm install
npm run dev      # http://localhost:3100
```

Produkcija:

```bash
npm run build
npm run start    # http://localhost:3100
```

## Struktura

```
app/
  layout.tsx        — <head>, SEO metapodaci, JSON-LD (GeneralContractor), header/footer
  page.tsx          — landing page (hero, FRCM, prednosti, usporedba, proces, obnova, FAQ…)
  globals.css       — dizajn sustav (boje, tipografija, komponente)
  layout.css        — header/footer/hero/sekcije
  sitemap.ts        — /sitemap.xml (automatski uključuje blog)
  robots.ts         — /robots.txt
  blog/
    page.tsx        — popis članaka
    [slug]/page.tsx — pojedini članak (Article + Breadcrumb JSON-LD)
    blog.css
components/          — Header, Footer, ikone, HeroArt, FrcmDiagram (inline SVG)
content/blog/*.md   — članci (Markdown + frontmatter)
lib/
  site.ts           — SVI PODACI O TVRTKI (telefon, mail, područje, URL) — mijenjajte ovdje
  blog.ts           — čitanje/renderiranje članaka
public/images/      — SVG grafike + mjesto za PRAVE FOTOGRAFIJE
```

## Što uređivati

### 1. Podaci o tvrtki
Sve na jednom mjestu: [`lib/site.ts`](lib/site.ts) — telefon, e-mail, područje rada,
kanonski URL (`url`). **Prije objave provjerite je li `url` točna poddomena.**

### 2. Prave fotografije (preporučeno za SEO i povjerenje)
Trenutno se koriste custom SVG ilustracije. Zamijenite ih pravim fotografijama
gotovih projekata / ugradnje:

- **OG slika za dijeljenje:** `public/images/og-cover.svg` → zamijenite s `og-cover.jpg`
  (1200×630) i u `app/layout.tsx` promijenite putanju.
- **Naslovne slike članaka:** `public/images/blog/*.svg` → stavite `.jpg` (1200×675) i
  ažurirajte polje `cover:` u frontmatteru članka.
- Za hero i dijagram možete zadržati SVG (oštri su i brzi) ili ubaciti fotografiju.

> Savjet: prave fotografije radova u Sisku/Petrinji jako pomažu i SEO-u i konverziji.

### 3. Novi članak na blogu
Dodajte `content/blog/moj-clanak.md`:

```markdown
---
title: "Naslov članka"
description: "Meta opis za Google (150–160 znakova)."
date: "2026-07-08"
author: "OTM-Solutions Gradnja"
cover: "/images/blog/moj-clanak.svg"
tags: ["FRCM", "Obnova"]
keywords: ["ključna", "riječ"]
---

Tekst članka u **Markdownu**…
```

Sitemap, popis članaka i „povezani članci" ažuriraju se automatski.

## SEO — što je uključeno

- Semantički HTML, hrvatski `lang="hr"`, jedan `<h1>` po stranici
- Puni metapodaci: title/description, canonical, OpenGraph, Twitter card
- Strukturirani podaci (JSON-LD): `GeneralContractor`, `FAQPage`, `Article`, `BreadcrumbList`
- Automatski `sitemap.xml` i `robots.txt`
- Ciljane ključne riječi: FRCM, ojačanje zidova, potresna obnova, samoobnova,
  seizmičko ojačanje, obnova kuće Sisak/Zagreb, Petrinja
- Brzo učitavanje: statičke stranice, bez vanjskih fontova/skripti, inline SVG grafike

## Deploy

Radi na svakoj Node platformi (Vercel, Netlify, vlastiti VPS). Za poddomenu
`frcm.otm-solutions-gradnja.com` usmjerite DNS na hosting i postavite `url` u `lib/site.ts`.
