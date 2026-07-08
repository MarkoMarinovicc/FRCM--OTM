import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { site } from '@/lib/site';
import { IconArrow } from '@/components/icons';
import './blog.css';

export const metadata: Metadata = {
  title: 'Blog o FRCM-u i potresnoj obnovi',
  description:
    'Stručni vodiči o FRCM ojačanju zidova, potresnoj obnovi i samoobnovi kuća u Sisku, ' +
    'Petrinji i Zagrebu. Praktični savjeti za vlasnike oštećenih zidanih kuća.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: `Blog o FRCM-u i potresnoj obnovi | ${site.brand}`,
    description: 'Vodiči o FRCM ojačanju i obnovi nakon potresa — Sisak, Petrinja, Zagreb.',
    url: `${site.url}/blog`,
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="blog-hero">
        <div className="container">
          <span className="eyebrow">Blog</span>
          <h1>FRCM, potresna obnova i samoobnova</h1>
          <p className="lead">
            Praktični vodiči za vlasnike zidanih kuća u Sisku, Petrinji i Zagrebu — kako
            ojačati ziđe, proći kroz obnovu i iskoristiti model samoobnove.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'clamp(28px, 4vw, 48px)' }}>
        <div className="container">
          {posts.length === 0 && <p>Uskoro objavljujemo prve članke.</p>}

          {featured && (
            <Link href={`/blog/${featured.slug}`} className="card card--hover blog-featured">
              <img src={featured.cover} alt="" loading="lazy" />
              <div className="blog-featured__body">
                <span className="pill">Izdvojeno</span>
                <div className="post-card__meta">{featured.dateLabel} · {featured.readingTime} min čitanja</div>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <span className="blog-featured__more">Pročitaj članak <IconArrow /></span>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="grid grid-3" style={{ marginTop: 34 }}>
              {rest.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card card--hover post-card">
                  <img src={p.cover} alt="" className="post-card__cover" loading="lazy" />
                  <div className="post-card__body">
                    <div className="post-card__meta">{p.dateLabel} · {p.readingTime} min čitanja</div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
