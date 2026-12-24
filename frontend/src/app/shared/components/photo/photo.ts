import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import type { ImageKey } from '../../../core/config/images';

/**
 * Responsive photograph from the central image registry.
 * Fills its host (the host defines size/aspect ratio). Alt text comes from `images.<key>`.
 * Every current photo is illustrative stock photography, so a small label can be shown.
 */
@Component({
  selector: 'app-photo',
  imports: [NgOptimizedImage, TranslatePipe],
  template: `
    <img
      [ngSrc]="image()"
      fill
      [sizes]="sizes()"
      [priority]="priority()"
      [alt]="decorative() ? '' : ('images.' + image() | translate)"
    />
    @if (showNote()) {
      <span class="tag tag--dark photo__note">{{ 'common.illustrativePhoto' | translate }}</span>
    }
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      overflow: hidden;
      background: var(--color-graphite);
    }
    img {
      object-fit: cover;
      transition: transform 1.1s var(--ease-out);
    }
    .photo__note {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      z-index: 2;
      font-size: 0.625rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Photo {
  readonly image = input.required<ImageKey>();
  readonly sizes = input('100vw');
  readonly priority = input(false);
  readonly decorative = input(false);
  readonly showNote = input(false);
}
