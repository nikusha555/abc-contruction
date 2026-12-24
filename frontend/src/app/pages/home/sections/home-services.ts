import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

import { SERVICES } from '../../../core/data/services.data';
import { ServiceTile } from '../../../shared/components/service-tile/service-tile';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/** Asymmetric editorial grid: 1 feature + 2 rows + 3 standard tiles. */
@Component({
  selector: 'app-home-services',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, ServiceTile, RevealDirective],
  template: `
    <section class="section section--light" aria-labelledby="services-title">
      <div class="container">
        <header class="section-head section-head--split">
          <div class="svc-head" appReveal>
            <p class="eyebrow">{{ 'servicesSection.eyebrow' | translate }}</p>
            <h2 class="section-title" id="services-title">
              {{ 'servicesSection.title' | translate }}
            </h2>
          </div>
          <div class="svc-head svc-head--side" appReveal [revealDelay]="100">
            <p class="section-lead">{{ 'servicesSection.text' | translate }}</p>
            <a class="link-arrow" routerLink="/services">
              {{ 'common.allServices' | translate }}
              <lucide-icon
                class="link-arrow__icon"
                [img]="ArrowRight"
                [size]="18"
                aria-hidden="true"
              />
            </a>
          </div>
        </header>

        <div class="svc-grid">
          @for (service of services; track service.slug; let i = $index) {
            <app-service-tile
              class="svc-grid__item"
              [service]="service"
              [variant]="i === 0 ? 'feature' : i < 3 ? 'row' : 'standard'"
              [sizes]="
                i === 0
                  ? '(min-width: 1024px) 58vw, 100vw'
                  : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
              "
              appReveal
              [revealDelay]="(i % 3) * 90"
            />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .svc-head {
      display: grid;
      gap: 1.25rem;
      justify-items: start;
    }
    .svc-grid {
      display: grid;
      gap: 1.25rem;
      grid-template-columns: 1fr;
    }
    @media (min-width: 640px) {
      .svc-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .svc-grid__item:nth-child(1),
      .svc-grid__item:nth-child(2),
      .svc-grid__item:nth-child(3) {
        grid-column: 1 / -1;
      }
    }
    @media (min-width: 1024px) {
      .svc-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 1.5rem;
      }
      .svc-grid__item:nth-child(1) {
        grid-column: 1 / span 7;
        grid-row: 1 / span 2;
      }
      .svc-grid__item:nth-child(2),
      .svc-grid__item:nth-child(3) {
        grid-column: 8 / span 5;
      }
      .svc-grid__item:nth-child(n + 4) {
        grid-column: span 4;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeServices {
  readonly services = SERVICES;
  readonly ArrowRight = ArrowRight;
}
