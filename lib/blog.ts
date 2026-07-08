import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

const md = new MarkdownIt({ html: true, linkify: true, typographer: true });

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;         // ISO YYYY-MM-DD
  dateLabel: string;    // hr format
  readingTime: number;  // min
  tags: string[];
  cover: string;        // path u /public
  author: string;
  keywords: string[];
};

export type Post = PostMeta & { html: string; content: string };

const HR_MONTHS = [
  'siječnja', 'veljače', 'ožujka', 'travnja', 'svibnja', 'lipnja',
  'srpnja', 'kolovoza', 'rujna', 'listopada', 'studenoga', 'prosinca',
];

function formatHrDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d}. ${HR_MONTHS[m - 1]} ${y}.`;
}

function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function fileToMeta(file: string): { data: Record<string, unknown>; content: string; slug: string } {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
  const { data, content } = matter(raw);
  return { data, content, slug };
}

function toMeta(data: Record<string, unknown>, content: string, slug: string): PostMeta {
  const date = String(data.date ?? '2026-01-01');
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date,
    dateLabel: formatHrDate(date),
    readingTime: readingTime(content),
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    cover: String(data.cover ?? '/images/blog/default.svg'),
    author: String(data.author ?? 'OTM-Solutions Gradnja'),
    keywords: Array.isArray(data.keywords) ? (data.keywords as string[]) : [],
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content, slug } = fileToMeta(f);
      return toMeta(data, content, slug);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | null {
  const file = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const meta = toMeta(data, content, slug);
  return { ...meta, content, html: md.render(content) };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
}
