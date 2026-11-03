import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getAllPosts } from '@/lib/blog';
import { anchorPhotos, fieldPhotos } from '@/lib/systems';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const lastBlog = posts[0]?.date ?? '2026-07-01';

  return [
    {
      url: `${site.url}/`,
      changeFrequency: 'monthly',
      priority: 1,
      images: [anchorPhotos.wall, anchorPhotos.detail, ...fieldPhotos].map((p) => `${site.url}${p.src}`),
    },
    { url: `${site.url}/blog`, lastModified: lastBlog, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
