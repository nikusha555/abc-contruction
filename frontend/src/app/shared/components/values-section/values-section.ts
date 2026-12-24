import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ClipboardCheck, HardHat, Layers, LucideAngularModule, ShieldCheck } from 'lucide-angular';

import { RevealDirective } from '../../directives/reveal.directive';

/** "Why ABC" — qualitative values only; no measurable claims. */
@Component({
  selector: 'app-values-section',
  imports: [TranslatePipe, LucideAngularModule, RevealDirective],
  template: `
    <section class="section section--dark values" aria-labelledby="values-title">
      <div class="values__grid-bg bg-grid" aria-hidden="true"></div>
      <span class="values__mark" aria-hidden="true">ABC</span>
      <div class="container values__inner">
        <div class="values__intro" appReveal>
          <p class="eyebrow">{{ 'values.eyebrow' | translate }}</p>
          <h2 class="section-title" id="values-title">{{ 'values.title' | translate }}</h2>
          <p class="section-lead">{{ 'values.text' | translate }}</p>
        </div>
        <ol class="values__list" role="list">
          @for (item of items; track item.key; let i = $index) {
            <li class="value" appReveal [revealDelay]="i * 90">
              <div class="value__head">
                <span class="value__icon" aria-hidden="true">
                  <lucide-icon [img]="item.icon" [size]="24" [strokeWidth]="1.75" />
                </span>
                <span class="value__num">0{{ i + 1 }}</span>
              </div>
              <h3 class="value__title">{{ 'values.items.' + item.key + '.title' | translate }}</h3>
              <p class="value__text">{{ 'values.items.' + item.key + '.text' | translate }}</p>
            </li>
          }
        </ol>
      </div>
      <div class="hazard values__hazard" aria-hidden="true"></div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .values {
      overflow: hidden;
    }
    .values__grid-bg {
      position: absolute;
      inset: 0;
      opacity: 0.5;
      mask-image: radial-gradient(ellipse at 80% 40%, black 0%, transparent 70%);
    }
    .values__mark {
      position: absolute;
      right: -2vw;
      bottom: -4vw;
      font-family: var(--font-latin);
      font-size: clamp(10rem, 28vw, 30rem);
      font-weight: 800;
      line-height: 0.8;
      letter-spacing: -0.06em;
      color: transparent;
      -webkit-text-stroke: 1px rgb(255 255 255 / 0.07);
      pointer-events: none;
      user-select: none;
    }
    .values__inner {
      position: relative;
      display: grid;
      gap: 3.5rem;
    }
    @media (min-width: 1024px) {
      .values__inner {
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: 5rem;
      }
      .values__intro {
        position: sticky;
        top: calc(var(--header-h) + 2rem);
        align-self: start;
      }
    }
    .values__intro {
      display: grid;
      gap: 1.5rem;
      align-content: start;
    }
    .values__list {
      display: grid;
      grid-template-columns: 1fr;
      border-top: 1px solid var(--color-line-dark);
    }
    @media (min-width: 640px) {
      .values__list {
        grid-template-columns: 1fr 1fr;
      }
      .value:nth-child(odd) {
        border-right: 1px solid var(--color-line-dark);
      }
    }
    .value {
      display: grid;
      gap: 1rem;
      align-content: start;
      padding: 2.25rem 0;
      border-bottom: 1px solid var(--color-line-dark);
      transition: background-color var(--dur-base) var(--ease-out);
    }
    @media (min-width: 640px) {
      .value {
        padding: 2.5rem 2.25rem;
      }
    }
    .value:hover {
      background: rgb(255 255 255 / 0.03);
    }
    .value__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .value__icon {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      background: var(--color-yellow);
      color: var(--color-black);
    }
    .value__num {
      font-family: var(--font-latin);
      font-size: var(--fs-xs);
      font-weight: 700;
      letter-spacing: 0.12em;
      color: var(--color-gray);
    }
    .value__title {
      font-size: var(--fs-h3);
    }
    .value__text {
      color: var(--color-on-dark-muted);
      font-size: var(--fs-small);
      line-height: 1.7;
    }
    .values__hazard {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ValuesSection {
  readonly items = [
    { key: 'expertise', icon: HardHat },
    { key: 'comprehensive', icon: Layers },
    { key: 'execution', icon: ClipboardCheck },
    { key: 'quality', icon: ShieldCheck },
  ] as const;
}
