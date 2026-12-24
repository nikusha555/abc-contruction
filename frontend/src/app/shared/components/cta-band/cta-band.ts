import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

import { RevealDirective } from '../../directives/reveal.directive';

/** Yellow cooperation call-to-action, reused at the end of most pages. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, RevealDirective],
  template: `
    <section class="cta" aria-labelledby="cta-title">
      <div class="cta__stripes" aria-hidden="true"></div>
      <div class="container cta__inner">
        <div appReveal>
          <p class="cta__eyebrow">{{ 'cta.eyebrow' | translate }}</p>
          <h2 class="cta__title" id="cta-title">{{ 'cta.title' | translate }}</h2>
        </div>
        <div class="cta__side" appReveal [revealDelay]="120">
          <p class="cta__text">{{ 'cta.text' | translate }}</p>
          <div class="btn-row">
            <a class="btn btn--dark" routerLink="/contact">
              {{ 'common.requestQuote' | translate }}
              <lucide-icon class="btn__icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
            </a>
            <a class="btn btn--outline-dark" routerLink="/services">{{
              'common.exploreServices' | translate
            }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .cta {
      position: relative;
      overflow: hidden;
      background: var(--color-yellow);
      color: var(--color-black);
      padding-block: clamp(4.5rem, 3rem + 6vw, 8.5rem);
    }
    .cta__stripes {
      position: absolute;
      top: 0;
      right: 0;
      width: min(46vw, 560px);
      height: 100%;
      background: repeating-linear-gradient(
        -45deg,
        rgb(16 17 19 / 0.07) 0 22px,
        transparent 22px 44px
      );
      clip-path: polygon(30% 0, 100% 0, 100% 100%, 0 100%);
    }
    .cta__inner {
      position: relative;
      display: grid;
      gap: 2.5rem;
      align-items: end;
    }
    @media (min-width: 1024px) {
      .cta__inner {
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        gap: 5rem;
      }
    }
    .cta__eyebrow {
      margin-bottom: 1.25rem;
      font-size: var(--fs-label);
      font-weight: 800;
      letter-spacing: var(--tracking-label);
      text-transform: uppercase;
    }
    .cta__title {
      font-size: var(--fs-display);
      line-height: var(--lh-tight);
      letter-spacing: var(--tracking-display);
      text-transform: uppercase;
    }
    :host-context(:lang(ka)) .cta__title {
      text-transform: none;
      font-size: var(--fs-h1);
    }
    .cta__side {
      display: grid;
      gap: 2rem;
    }
    .cta__text {
      font-size: var(--fs-lead);
      max-width: 44ch;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBand {
  readonly ArrowRight = ArrowRight;
}
