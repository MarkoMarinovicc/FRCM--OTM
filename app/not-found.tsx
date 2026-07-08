import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '52vh', display: 'grid', placeItems: 'center' }}>
      <div className="container" style={{ maxWidth: 560 }}>
        <span className="eyebrow">Greška 404</span>
        <h1>Stranica nije pronađena</h1>
        <p className="lead" style={{ marginInline: 'auto' }}>
          Tražena stranica ne postoji ili je premještena. Vratite se na početnu ili
          pogledajte naše vodiče o FRCM-u i obnovi.
        </p>
        <div className="hero__cta" style={{ justifyContent: 'center', marginTop: 24 }}>
          <Link className="btn btn--primary btn--lg" href="/">Početna</Link>
          <Link className="btn btn--ghost btn--lg" href="/blog">Blog</Link>
        </div>
      </div>
    </section>
  );
}
