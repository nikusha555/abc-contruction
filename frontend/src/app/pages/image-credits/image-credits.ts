import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { IMAGE_LIST } from '../../core/config/images';
import { SeoService } from '../../core/seo/seo.service';
import { PageHero } from '../../shared/components/page-hero/page-hero';

/** Attribution for Creative Commons photography (required by CC BY / CC BY-SA). */
@Component({
  selector: 'app-image-credits',
  imports: [TranslatePipe, PageHero],
  template: `
    <app-page-hero
      eyebrow="credits.eyebrow"
      title="credits.title"
      lead="credits.lead"
      [breadcrumbs]="[{ label: 'credits.title' }]"
    />
    <section class="section section--white">
      <div class="container">
        <div class="table-wrap">
          <table class="credits">
            <caption class="visually-hidden">
              {{
                'credits.title' | translate
              }}
            </caption>
            <thead>
              <tr>
                <th scope="col">{{ 'credits.photo' | translate }}</th>
                <th scope="col">{{ 'credits.author' | translate }}</th>
                <th scope="col">{{ 'credits.license' | translate }}</th>
                <th scope="col">{{ 'credits.source' | translate }}</th>
              </tr>
            </thead>
            <tbody>
              @for (image of images; track image.key) {
                <tr>
                  <td>
                    <img
                      class="thumb"
                      [src]="'/images/' + image.key + '-640.webp'"
                      width="96"
                      height="64"
                      loading="lazy"
                      [alt]="'images.' + image.key | translate"
                    />
                  </td>
                  <td>{{ image.credit.author }}</td>
                  <td>
                    @if (image.credit.licenseUrl) {
                      <a
                        [href]="image.credit.licenseUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        >{{ image.credit.license }}</a
                      >
                    } @else {
                      {{ image.credit.license }}
                    }
                  </td>
                  <td>
                    <a [href]="image.credit.source" target="_blank" rel="noopener noreferrer"
                      >Wikimedia Commons</a
                    >
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p class="note">{{ 'credits.note' | translate }}</p>
      </div>
    </section>
  `,
  styles: `
    .table-wrap {
      overflow-x: auto;
    }
    .credits {
      width: 100%;
      min-width: 640px;
      border-collapse: collapse;
      font-size: var(--fs-small);
    }
    th {
      text-align: left;
      padding: 0.875rem 1rem 0.875rem 0;
      border-bottom: 2px solid var(--color-black);
      font-size: var(--fs-label);
      letter-spacing: var(--tracking-label);
      text-transform: uppercase;
    }
    td {
      padding: 0.875rem 1rem 0.875rem 0;
      border-bottom: 1px solid var(--color-border);
      vertical-align: middle;
    }
    .thumb {
      width: 96px;
      height: 64px;
      object-fit: cover;
    }
    a {
      text-decoration-color: var(--color-yellow);
      text-decoration-thickness: 2px;
    }
    .note {
      margin-top: 2rem;
      max-width: 70ch;
      color: var(--color-text-muted);
      font-size: var(--fs-small);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageCredits {
  readonly images = IMAGE_LIST;

  constructor() {
    inject(SeoService).set({ title: 'seo.credits.title', description: 'seo.credits.description' });
  }
}
