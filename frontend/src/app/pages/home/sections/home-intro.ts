import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

import { SERVICES } from '../../../core/data/services.data';
import { Photo } from '../../../shared/components/photo/photo';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home-intro',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, Photo, RevealDirective],
  template: `
    <section class="section section--white intro" id="intro" aria-labelledby="intro-title">
      <div class="container intro__grid">
        <div class="intro__text">
          <p class="eyebrow" appReveal>{{ 'intro.eyebrow' | translate }}</p>
          <h2 class="intro__title" id="intro-title" appReveal [revealDelay]="80">
            {{ 'intro.title' | translate }}
          </h2>
          <div class="prose prose--lead" appReveal [revealDelay]="140">
            <p>{{ 'intro.text1' | translate }}</p>
            <p>{{ 'intro.text2' | translate }}</p>
          </div>
          <ol class="intro__areas" role="list" appReveal [revealDelay]="200">
            @for (service of services; track service.slug) {
              <li>
                <a [routerLink]="['/services', service.slug]">
                  <span class="index-num">{{ service.number }}</span>
                  <span>{{ 'services.items.' + service.key + '.title' | translate }}</span>
                </a>
              </li>
            }
          </ol>
          <a class="btn btn--outline-dark intro__cta" routerLink="/about" appReveal>
            {{ 'common.learnMore' | translate }}
            <lucide-icon class="btn__icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
          </a>
        </div>

        <figure class="intro__figure" appReveal="mask">
          <div class="intro__block" aria-hidden="true"></div>
          <app-photo
            class="intro__photo"
            image="intro-street-excavation"
            sizes="(min-width: 1024px) 44vw, 100vw"
            [showNote]="true"
          />
          <figcaption class="intro__caption">
            <span class="intro__caption-mark" aria-hidden="true"></span>
            {{ 'intro.caption' | translate }}
          </figcaption>
        </figure>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .intro__grid {
      display: grid;
      gap: clamp(3rem, 2rem + 4vw, 6rem);
      align-items: center;
    }
    @media (min-width: 1024px) {
      .intro__grid {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      }
    }
    .intro__text {
      display: grid;
      gap: 1.75rem;
      justify-items: start;
    }
    .intro__title {
      font-size: var(--fs-h2);
      max-width: 20ch;
    }
    :host-context(:lang(ka)) .intro__title {
      max-width: 26ch;
    }
    .intro__areas {
      display: grid;
      grid-template-columns: 1fr;
      width: 100%;
      border-top: 1px solid var(--color-border);
    }
    @media (min-width: 640px) {
      .intro__areas {
        grid-template-columns: 1fr 1fr;
        column-gap: 2rem;
      }
    }
    .intro__areas a {
      display: flex;
      align-items: baseline;
      gap: 0.875rem;
      padding: 0.95rem 0;
      border-bottom: 1px solid var(--color-border);
      font-weight: 600;
      font-size: var(--fs-small);
      text-decoration: none;
      transition: padding var(--dur-base) var(--ease-out);
    }
    .intro__areas a:hover {
      padding-left: 0.5rem;
    }
    .intro__cta {
      margin-top: 0.5rem;
    }
    .intro__figure {
      position: relative;
      padding: 0 0 2.5rem 2.5rem;
    }
    .intro__block {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 58%;
      height: 62%;
      background: var(--color-yellow);
    }
    .intro__photo {
      position: relative;
      aspect-ratio: 4 / 5;
    }
    .intro__caption {
      position: absolute;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      max-width: 70%;
      padding: 1.125rem 1.5rem;
      background: var(--color-black);
      color: var(--color-white);
      font-size: var(--fs-xs);
      font-weight: 600;
      line-height: 1.4;
    }
    .intro__caption-mark {
      flex: none;
      width: 10px;
      height: 10px;
      background: var(--color-yellow);
    }
    @media (max-width: 639px) {
      .intro__figure {
        padding: 0 0 1.5rem 1.5rem;
      }
      .intro__photo {
        aspect-ratio: 4 / 3.6;
      }
      .intro__caption {
        max-width: 85%;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeIntro {
  readonly services = SERVICES;
  readonly ArrowRight = ArrowRight;
}
