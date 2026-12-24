import { BrickWall, CloudRain, Droplets, Grid2x2, Route, Waves } from 'lucide-angular';

import type { ServiceItem, ServiceKey } from '../models/content.models';

/** The six service areas (slugs match the backend seed). Texts live in the i18n files. */
export const SERVICES: readonly ServiceItem[] = [
  {
    key: 'sewerage',
    slug: 'external-sewerage-networks',
    number: '01',
    image: 'service-sewerage',
    icon: Waves,
  },
  {
    key: 'stormwater',
    slug: 'stormwater-drainage-systems',
    number: '02',
    image: 'service-stormwater',
    icon: CloudRain,
  },
  {
    key: 'waterSupply',
    slug: 'drinking-water-supply-networks',
    number: '03',
    image: 'service-water-supply',
    icon: Droplets,
  },
  { key: 'road', slug: 'road-construction', number: '04', image: 'service-road', icon: Route },
  {
    key: 'curbstone',
    slug: 'curbstone-installation',
    number: '05',
    image: 'service-curbstone',
    icon: BrickWall,
  },
  { key: 'paving', slug: 'paving-works', number: '06', image: 'service-paving', icon: Grid2x2 },
];

export function findServiceBySlug(slug: string | null | undefined): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function findServiceByKey(key: ServiceKey): ServiceItem {
  const service = SERVICES.find((item) => item.key === key);
  if (!service) {
    throw new Error(`Unknown service key: ${key}`);
  }
  return service;
}
