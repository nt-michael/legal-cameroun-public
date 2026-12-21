// WordPress Data Transformation Utilities

import { WPPost } from './wordpress';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  dateFormatted: string;
  modified: string;
  image: string;
  imageAlt: string;
  category: string;
  categorySlug: string;
  categories: Array<{ name: string; slug: string }>;
  author: string;
  /** Job title from the author's WordPress biography, in the page language */
  authorRole?: string;
  authorAvatar?: string;
  readTime: string;
  link?: string;
}

// HTML entity decoder
export function decodeHtmlEntities(text: string): string {
  const entities: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#039;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&#8217;': "'",
    '&#8216;': "'",
    '&#8220;': '"',
    '&#8221;': '"',
    '&#8211;': '-',
    '&#8212;': '-',
    '&hellip;': '...',
    '&rsquo;': "'",
    '&lsquo;': "'",
    '&rdquo;': '"',
    '&ldquo;': '"',
    '&mdash;': '-',
    '&ndash;': '-',
  };

  return text.replace(/&[#\w]+;/g, (match) => entities[match] || match);
}

// Strip HTML tags
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Calculate read time (avg 200 words/minute for French)
export function calculateReadTime(content: string, locale: 'fr' | 'en' = 'fr'): string {
  const text = stripHtml(content);
  const words = text.split(/\s+/).filter(word => word.length > 0).length;
  const minutes = Math.max(1, Math.ceil(words / 200));

  if (locale === 'fr') {
    return `${minutes} min`;
  }
  return `${minutes} min read`;
}

// Format date for display
export function formatDate(dateString: string, locale: 'fr' | 'en' = 'fr'): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Format date short (for cards)
export function formatDateShort(dateString: string, locale: 'fr' | 'en' = 'fr'): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Get relative time (e.g., "2 days ago")
export function getRelativeTime(dateString: string, locale: 'fr' | 'en' = 'fr'): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals = [
    { label: { fr: 'an', en: 'year' }, seconds: 31536000 },
    { label: { fr: 'mois', en: 'month' }, seconds: 2592000 },
    { label: { fr: 'jour', en: 'day' }, seconds: 86400 },
    { label: { fr: 'heure', en: 'hour' }, seconds: 3600 },
    { label: { fr: 'minute', en: 'minute' }, seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      const label = interval.label[locale];
      if (locale === 'fr') {
        return `Il y a ${count} ${label}${count > 1 && label !== 'mois' ? 's' : ''}`;
      }
      return `${count} ${label}${count > 1 ? 's' : ''} ago`;
    }
  }

  return locale === 'fr' ? "À l'instant" : 'Just now';
}

// The author's WordPress biography holds the job title as "French | English"; without "|" the same text is used for both
export function authorRole(description: string | undefined, locale: 'fr' | 'en'): string | undefined {
  if (!description) return undefined;
  const [fr, en] = decodeHtmlEntities(stripHtml(description)).split('|').map((part) => part.trim());
  return (locale === 'en' && en ? en : fr) || undefined;
}

// Articles are written in the WordPress back office, served at live.legalcameroun.com. Links
// copied from there sent readers to the back office instead of the public site. Page links become
// site-relative paths. Files under /wp-* (images, PDFs) only exist on the WordPress host and stay.
const BACK_OFFICE_LINK = /href=(["'])(?:https?:)?\/\/live\.legalcameroun\.com(\/[^"']*)?\1/gi;

// Those files must be called over https. A browser can block a file that an https page loads
// over http ("mixed content"), the embedded PDF viewer first of all.
const BACK_OFFICE_FILE_OVER_HTTP = /http:\/\/live\.legalcameroun\.com\/wp-/gi;

export function rewriteBackOfficeLinks(html: string): string {
  return html
    .replace(BACK_OFFICE_LINK, (match, quote: string, path: string = '/') =>
      path.startsWith('/wp-') ? match : `href=${quote}${path}${quote}`
    )
    .replace(BACK_OFFICE_FILE_OVER_HTTP, 'https://live.legalcameroun.com/wp-');
}

// Transform WordPress post to app format
export function transformPost(wpPost: WPPost, locale: 'fr' | 'en' = 'fr'): BlogPost {
  const featuredMedia = wpPost._embedded?.['wp:featuredmedia']?.[0];
  const terms = wpPost._embedded?.['wp:term']?.[0] || [];
  const author = wpPost._embedded?.author?.[0];

  // Get best available image size
  const imageUrl = featuredMedia?.media_details?.sizes?.large?.source_url
    || featuredMedia?.source_url
    || '/images/blog-placeholder.svg';

  const titleEn = wpPost.meta?._post_title_en;
  const excerptEn = wpPost.meta?._post_excerpt_en;
  const contentEn = wpPost.meta?._post_content_en;

  return {
    id: wpPost.id.toString(),
    slug: wpPost.slug,
    title: decodeHtmlEntities((locale === 'en' && titleEn) ? titleEn : wpPost.title.rendered),
    excerpt: decodeHtmlEntities(stripHtml((locale === 'en' && excerptEn) ? excerptEn : wpPost.excerpt.rendered)),
    content: rewriteBackOfficeLinks((locale === 'en' && contentEn) ? contentEn : wpPost.content.rendered),
    date: wpPost.date,
    dateFormatted: formatDate(wpPost.date, locale),
    modified: wpPost.modified,
    image: imageUrl,
    imageAlt: featuredMedia?.alt_text || decodeHtmlEntities(wpPost.title.rendered),
    category: (locale === 'en' && terms[0]?.name_en) ? terms[0].name_en : (terms[0]?.name || (locale === 'fr' ? 'Non classé' : 'Uncategorized')),
    categorySlug: terms[0]?.slug || 'uncategorized',
    categories: terms.map(t => ({ name: (locale === 'en' && t.name_en) ? t.name_en : t.name, slug: t.slug })),
    author: author?.name || 'Legal Cameroun',
    authorRole: authorRole(author?.description, locale),
    authorAvatar: author?.avatar_urls?.['96'],
    readTime: calculateReadTime(wpPost.content.rendered, locale),
    link: wpPost.link,
  };
}

// Transform multiple posts
export function transformPosts(wpPosts: WPPost[], locale: 'fr' | 'en' = 'fr'): BlogPost[] {
  return wpPosts.map(post => transformPost(post, locale));
}

// Sanitize HTML content for safe rendering
export function sanitizeContent(html: string): string {
  // Remove potentially dangerous elements but keep safe formatting
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/on\w+='[^']*'/gi, '');
}

// Extract table of contents from content
export function extractTableOfContents(html: string): Array<{ id: string; text: string; level: number }> {
  const headingRegex = /<h([2-4])[^>]*(?:id="([^"]*)")?[^>]*>([^<]+)<\/h[2-4]>/gi;
  const toc: Array<{ id: string; text: string; level: number }> = [];
  let match;

  while ((match = headingRegex.exec(html)) !== null) {
    const level = parseInt(match[1]);
    const id = match[2] || match[3].toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    const text = decodeHtmlEntities(match[3]);
    toc.push({ id, text, level });
  }

  return toc;
}

const PDF_LINK = /<a\s+([^>]*?)href=["']([^"']+\.pdf)["']([^>]*)>(.*?)<\/a>/gi;

// A WordPress "File" block, or a paragraph (captured, to see if a link stands alone in it)
const FILE_BLOCK_OR_PARAGRAPH =
  /<div\b[^>]*\bclass=["'](?:[^"']*\s)?wp-block-file(?:\s[^"']*)?["'][^>]*>[\s\S]*?<\/div>|<p\b[^>]*>([\s\S]*?)<\/p>/gi;

// True when the PDF sits on one of our own hosts (or has a relative address).
// Other sites can forbid embedding (X-Frame-Options), which leaves the viewer empty.
function isOwnPdf(url: string): boolean {
  const host = url.match(/^(?:https?:)?\/\/([^/?#:]+)/i);
  if (!host) return !/^[a-z][a-z0-9+.-]*:/i.test(url);
  return /(?:^|\.)legalcameroun\.(?:com|local)$/i.test(host[1]);
}

// Inline viewer + download button for one PDF
function pdfViewerHtml(url: string, linkText: string): string {
  const fileName = linkText || url.split('/').pop() || 'Document PDF';
  return `
        <div class="pdf-viewer-container not-prose my-6 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
          <object data="${url}" type="application/pdf" width="100%" height="600" class="w-full">
            <p class="p-4 text-gray-600 dark:text-gray-400">
              Votre navigateur ne supporte pas l&apos;affichage PDF.
              <a href="${url}" target="_blank" rel="noopener noreferrer" class="text-primary-600 underline">${fileName}</a>
            </p>
          </object>
          <div class="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <span class="text-sm text-gray-600 dark:text-gray-400">${fileName}</span>
            <a href="${url}" target="_blank" rel="noopener noreferrer" download class="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              Télécharger
            </a>
          </div>
        </div>`;
}

// The PDF link of a paragraph that holds nothing else (bold, italic and line breaks aside)
function standalonePdfLink(paragraphInner: string): { url: string; text: string } | null {
  if ((paragraphInner.match(/<a\b/gi) || []).length !== 1) return null;

  const link = [...paragraphInner.matchAll(PDF_LINK)][0];
  if (!link) return null;

  const rest = paragraphInner
    .replace(link[0], '')
    .replace(/<\/?(?:strong|em|b|i|u|span|mark|br)\b[^>]*>/gi, '')
    .replace(/&nbsp;|\s/g, '');

  return rest === '' ? { url: link[2], text: link[4] } : null;
}

// Apply `transform` to the parts of the HTML that sit outside any table or list
function mapOutsideTablesAndLists(html: string, transform: (segment: string) => string): string {
  let result = '';
  let depth = 0;
  let cursor = 0;

  for (const tag of html.matchAll(/<(\/?)(?:table|ul|ol)\b[^>]*>/gi)) {
    const index = tag.index ?? 0;

    if (tag[1] === '') {
      if (depth === 0) {
        result += transform(html.slice(cursor, index));
        cursor = index;
      }
      depth++;
    } else if (depth > 0) {
      depth--;
      if (depth === 0) {
        const end = index + tag[0].length;
        result += html.slice(cursor, end);
        cursor = end;
      }
    }
  }

  const tail = html.slice(cursor);
  return result + (depth === 0 ? transform(tail) : tail);
}

// Replace PDF links with inline viewer + download button.
// Only two kinds of link become a viewer: the WordPress "File" block, and a link
// alone in its paragraph. Anywhere else (table, list, sentence, button) the viewer
// has no room, so the link stays a plain link. A PDF hosted on another site also
// stays a plain link, wherever it is.
export function processPdfLinks(html: string): string {
  const renderedUrls = new Set<string>(); // One viewer per PDF per article

  return mapOutsideTablesAndLists(html, (segment) =>
    segment.replace(FILE_BLOCK_OR_PARAGRAPH, (match: string, paragraphInner: string | undefined) => {
      if (paragraphInner === undefined) {
        // File block: its first link becomes the viewer, its "download" twin is dropped
        return match.replace(PDF_LINK, (link, _before, url, _after, linkText) => {
          if (!isOwnPdf(url)) return link;
          if (renderedUrls.has(url)) return '';
          renderedUrls.add(url);
          return pdfViewerHtml(url, linkText);
        });
      }

      const link = standalonePdfLink(paragraphInner);
      if (!link || !isOwnPdf(link.url) || renderedUrls.has(link.url)) return match;
      renderedUrls.add(link.url);
      return pdfViewerHtml(link.url, link.text);
    })
  );
}

// Comment types
export interface Comment {
  id: number;
  author: string;
  authorAvatar?: string;
  date: string;
  dateFormatted: string;
  content: string;
  parentId: number;
  children: Comment[];
}

// Transform flat WP comments into nested tree
export function transformComments(
  wpComments: Array<{
    id: number;
    author_name: string;
    author_avatar_urls?: Record<string, string>;
    date: string;
    content: { rendered: string };
    parent: number;
  }>,
  locale: 'fr' | 'en' = 'fr'
): Comment[] {
  const commentMap = new Map<number, Comment>();
  const roots: Comment[] = [];

  // First pass: create all comment objects
  for (const wc of wpComments) {
    commentMap.set(wc.id, {
      id: wc.id,
      author: wc.author_name || (locale === 'fr' ? 'Anonyme' : 'Anonymous'),
      authorAvatar: wc.author_avatar_urls?.['48'],
      date: wc.date,
      dateFormatted: formatDate(wc.date, locale),
      content: wc.content.rendered,
      parentId: wc.parent,
      children: [],
    });
  }

  // Second pass: build tree
  for (const comment of commentMap.values()) {
    if (comment.parentId === 0) {
      roots.push(comment);
    } else {
      const parent = commentMap.get(comment.parentId);
      if (parent) {
        parent.children.push(comment);
      } else {
        roots.push(comment);
      }
    }
  }

  return roots;
}

// Add IDs to headings for anchor links
export function addHeadingIds(html: string): string {
  let counter = 0;
  return html.replace(/<h([2-4])([^>]*)>([^<]+)<\/h[2-4]>/gi, (match, level, attrs, text) => {
    if (attrs.includes('id=')) return match;
    const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') || `heading-${++counter}`;
    return `<h${level}${attrs} id="${id}">${text}</h${level}>`;
  });
}
