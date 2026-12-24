import type { NewsArticle } from '../models/content.models';

/**
 * No news has been published yet. Articles will come from the backend API;
 * the UI renders a designed empty state until then. Do not add invented articles here.
 */
export const NEWS: readonly NewsArticle[] = [];

export function findNewsBySlug(slug: string | null | undefined): NewsArticle | undefined {
  return NEWS.find((article) => article.slug === slug);
}
