import type { LucideIconData } from 'lucide-angular';

import type { ImageKey } from '../config/images';

/** Translation sub-key of a service, e.g. `services.items.sewerage.title`. */
export type ServiceKey =
  'sewerage' | 'stormwater' | 'waterSupply' | 'road' | 'curbstone' | 'paving';

export interface ServiceItem {
  key: ServiceKey;
  /** URL slug — identical to `services.slug` in the database seed. */
  slug: string;
  number: string;
  image: ImageKey;
  icon: LucideIconData;
}

/**
 * Illustrative portfolio entry used for the initial design.
 * Titles describe a type of work, never a real project; images are stock photography.
 * Will be replaced by real project data from the API.
 */
export interface ProjectShowcaseItem {
  slug: string;
  key: string;
  service: ServiceKey;
  images: readonly ImageKey[];
  illustrative: true;
}

export interface NewsArticle {
  slug: string;
  publishedAt: string;
  coverImage: string | null;
  title: string;
  excerpt: string;
  content: string;
}
