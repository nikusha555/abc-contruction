import type { ProjectShowcaseItem, ServiceKey } from '../models/content.models';

/**
 * ILLUSTRATIVE SHOWCASE — not real ABC Construction projects.
 * Each entry presents a type of work with stock photography so the portfolio design can be
 * reviewed before real projects are published. No names, locations or dates are invented.
 * Replace with API data (`projects` table) once real projects exist.
 */
export const PROJECT_SHOWCASE: readonly ProjectShowcaseItem[] = [
  {
    slug: 'asphalt-paving-works',
    key: 'asphaltPaving',
    service: 'road',
    images: ['showcase-asphalt-paver', 'service-road', 'showcase-road-roller'],
    illustrative: true,
  },
  {
    slug: 'utility-trench-works',
    key: 'utilityTrench',
    service: 'waterSupply',
    images: ['showcase-excavator-night', 'intro-street-excavation', 'service-water-supply'],
    illustrative: true,
  },
  {
    slug: 'surface-compaction',
    key: 'compaction',
    service: 'road',
    images: ['showcase-road-roller', 'showcase-asphalt-paver'],
    illustrative: true,
  },
  {
    slug: 'stormwater-culvert-installation',
    key: 'culvert',
    service: 'stormwater',
    images: ['service-stormwater', 'showcase-pipes', 'service-sewerage'],
    illustrative: true,
  },
  {
    slug: 'curb-and-edge-works',
    key: 'curbEdge',
    service: 'curbstone',
    images: ['service-curbstone', 'showcase-street-works', 'service-paving'],
    illustrative: true,
  },
  {
    slug: 'paved-pedestrian-surfaces',
    key: 'pavedSurfaces',
    service: 'paving',
    images: ['service-paving', 'service-curbstone'],
    illustrative: true,
  },
];

export function findProjectBySlug(
  slug: string | null | undefined,
): ProjectShowcaseItem | undefined {
  return PROJECT_SHOWCASE.find((project) => project.slug === slug);
}

export function projectsByService(service: ServiceKey | null): readonly ProjectShowcaseItem[] {
  return service
    ? PROJECT_SHOWCASE.filter((project) => project.service === service)
    : PROJECT_SHOWCASE;
}
