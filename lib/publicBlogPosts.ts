import { BLOG_POSTS as archive, type BlockType } from './blogPosts';
import { LONG_GUIDES_20261230 } from './guides20261231b';
import { GUIDES_C } from './guides20261230c';
import { GUIDES_D } from './guides20261230d';
import { applyRewrites } from './rewrites20261230';
import { applyFinalPass } from './posts20261230c';
import { applyBlogCleanup20261230 } from './blogCleanup20261230';
import { applyUpdates20261231 } from './updates20261231';
import { applyUpdates20261230 } from './updates20261230';
import { applyUpdates20261220 } from './updates20261220';

export type { BlockType } from './blogPosts';

// Keep retired articles archived in source, not in public pages, lists or sitemap.
const retiredSlugs = new Set([
  'do-we-need-an-11-plus-tutor',
  'online-vs-in-person-11-plus-tutoring-which-is-better',
  'is-a-tutor-necessary-for-grammar-school-entrance',
]);

function removeRetiredLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (original, label: string, href: string) => {
    if (href === '/tutors' || href.startsWith('/tutors/') || href.startsWith('/tutors#')) return label;
    if (!href.startsWith('/blog/')) return original;
    const slug = href.slice('/blog/'.length).split(/[/?#]/, 1)[0];
    return retiredSlugs.has(slug) ? label : original;
  });
}

function cleanBlock(block: BlockType): BlockType {
  if ('text' in block) return { ...block, text: removeRetiredLinks(block.text) };
  if ('items' in block) return { ...block, items: block.items.map(removeRetiredLinks) };
  if (block.type === 'table') {
    return { ...block, headers: block.headers.map(removeRetiredLinks), rows: block.rows.map(row => row.map(removeRetiredLinks)) };
  }
  return block;
}

export const BLOG_POSTS = applyRewrites(applyFinalPass([...GUIDES_D, ...GUIDES_C, ...LONG_GUIDES_20261230, ...applyBlogCleanup20261230(applyUpdates20261231(applyUpdates20261230(applyUpdates20261220(archive
  .filter(post => !retiredSlugs.has(post.slug))
  .map(post => ({ ...post, content: post.content.map(cleanBlock) }))))))]));

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find(post => post.slug === slug);
}

export function getAllSlugs() {
  return BLOG_POSTS.map(post => post.slug);
}
