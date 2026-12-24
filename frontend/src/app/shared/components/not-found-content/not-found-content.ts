import { ChangeDetectionStrategy, Component, inject, input, RESPONSE_INIT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';

/**
 * 404 content. Rendering it on the server sets the HTTP status to 404 (RESPONSE_INIT),
 * so unknown pages and unknown detail slugs are not indexed as soft-404s.
 */
@Component({
  selector: 'app-not-found-content',
  imports: [RouterLink, TranslatePipe, LucideAngularModule],
  template: `
    <section class="nf bg-grid">
      <div class="container nf__inner">
        <p class="nf__code" aria-hidden="true">404</p>
        <div class="nf__body">
          <p class="eyebrow eyebrow--on-dark">{{ 'notFound.eyebrow' | translate }}</p>
          <h1 class="nf__title">{{ title() | translate }}</h1>
          <p class="nf__text">{{ text() | translate }}</p>
          <div class="btn-row">
            <a class="btn btn--primary" [routerLink]="backLink()">
              <lucide-icon [img]="ArrowLeft" [size]="18" aria-hidden="true" />
              {{ backLabel() | translate }}
            </a>
            <a class="btn btn--outline-light" routerLink="/contact">{{
              'nav.contact' | translate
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
    .nf {
      min-height: 100svh;
      display: flex;
      align-items: center;
      padding-block: calc(var(--header-h) + 3rem) 5rem;
      background-color: var(--color-black);
      color: var(--color-white);
      overflow: hidden;
    }
    .nf__inner {
      display: grid;
      gap: 2rem;
      align-items: center;
    }
    @media (min-width: 1024px) {
      .nf__inner {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 4rem;
      }
    }
    .nf__code {
      font-family: var(--font-latin);
      font-size: clamp(7rem, 4rem + 18vw, 20rem);
      font-weight: 800;
      line-height: 0.85;
      letter-spacing: -0.06em;
      color: transparent;
      -webkit-text-stroke: 2px var(--color-yellow);
    }
    .nf__body {
      display: grid;
      gap: 1.5rem;
    }
    .nf__title {
      font-size: var(--fs-h2);
    }
    .nf__text {
      color: var(--color-on-dark-muted);
      font-size: var(--fs-lead);
      max-width: 46ch;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundContent {
  readonly title = input('notFound.title');
  readonly text = input('notFound.text');
  readonly backLink = input<string>('/');
  readonly backLabel = input('notFound.home');

  readonly ArrowLeft = ArrowLeft;

  constructor() {
    const responseInit = inject(RESPONSE_INIT, { optional: true });
    if (responseInit) {
      responseInit.status = 404;
    }
  }
}
