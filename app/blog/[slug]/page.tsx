import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPost, getAllSlugs, getAllPosts } from '@/lib/blog';
import { site } from '@/lib/site';
import { IconArrow, IconPhone } from '@/components/icons';
import '../blog.css';

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.date,
      images: [{ url: post.cover, alt: post.title }],
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getAllPosts().filter((p) => p.slug !== slug).slice(0, 2);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: `${site.url}/images/og-cover.svg` },
    },
    image: `${site.url}${post.cover}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.url}/blog/${post.slug}` },
    inLanguage: 'hr',
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Početna', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <article className="article">
        <header className="article__hero">
          <div className="container article__head">
            <nav className="crumbs" aria-label="Navigacijski put">
              <Link href="/">Početna</Link> <span>/</span> <Link href="/blog">Blog</Link>
            </nav>
            <div className="article__tags">
              {post.tags.map((t) => <span key={t} className="pill">{t}</span>)}
            </div>
            <h1>{post.title}</h1>
            <p className="lead">{post.description}</p>
            <div className="article__meta">
              {post.author} · {post.dateLabel} · {post.readingTime} min čitanja
            </div>
          </div>
        </header>

        <div className="container article__cover-wrap">
          <img src={post.cover} alt={post.title} className="article__cover" />
        </div>

        <div className="container article__layout">
          <div className="article__body" dangerouslySetInnerHTML={{ __html: post.html }} />

          <aside className="article__aside">
            <div className="card article__cta">
              <h3>Trebate ojačati kuću?</h3>
              <p>Procjena stanja i savjet o razini obnove — bez obveze.</p>
              <a className="btn btn--primary" href={`tel:${site.phonePrimaryE164}`}>
                <IconPhone /> {site.phonePrimary}
              </a>
              <a className="article__cta-link" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', maxWidth: '100%', flexWrap: 'wrap', gap: 16 }}>
              <h2 style={{ margin: 0 }}>Pročitajte i ovo</h2>
              <Link className="btn btn--ghost" href="/blog">Svi članci <IconArrow /></Link>
            </div>
            <div className="grid grid-2">
              {related.map((p) => (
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
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}
