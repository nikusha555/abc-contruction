import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

import { IMAGES, isImageKey } from './images';

const BREAKPOINTS = [640, 1280, 1920];

/**
 * Maps a registry key + requested width to the closest pre-generated WebP file:
 * /images/<key>-<width>.webp. Keys are type-checked against the registry.
 */
export function siteImageLoader(config: ImageLoaderConfig): string {
  if (!isImageKey(config.src)) {
    return config.src;
  }
  const available = IMAGES[config.src].widths;
  const requested = config.width ?? 1280;
  const width = available.find((w) => w >= requested) ?? available[available.length - 1];
  return `/images/${config.src}-${width}.webp`;
}

export function provideSiteImages(): Provider[] {
  return [
    { provide: IMAGE_LOADER, useValue: siteImageLoader },
    {
      provide: IMAGE_CONFIG,
      useValue: { breakpoints: BREAKPOINTS, disableImageSizeWarning: true },
    },
  ];
}
