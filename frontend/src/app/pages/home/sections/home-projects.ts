import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, Info, LucideAngularModule } from 'lucide-angular';

import { PROJECT_SHOWCASE } from '../../../core/data/projects.data';
import { ProjectCard } from '../../../shared/components/project-card/project-card';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home-projects',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, ProjectCard, RevealDirective],
  template: `
    <section class="section section--white" aria-labelledby="projects-title">
      <div class="container">
        <header class="section-head section-head--split">
          <div class="head" appReveal>
            <p class="eyebrow">{{ 'projectsSection.eyebrow' | translate }}</p>
            <h2 class="section-title" id="projects-title">
              {{ 'projectsSection.title' | translate }}
            </h2>
          </div>
          <div class="head" appReveal [revealDelay]="100">
            <p class="section-lead">{{ 'projectsSection.text' | translate }}</p>
          </div>
        </header>

        <div class="pf-grid">
          @for (project of featured; track project.slug; let i = $index) {
            <app-project-card
              class="pf-grid__item"
              [project]="project"
              [shape]="shapes[i]"
              [sizes]="
                i === 0 || i === 3
                  ? '(min-width: 1024px) 58vw, 100vw'
                  : '(min-width: 1024px) 42vw, 100vw'
              "
              appReveal
              [revealDelay]="(i % 2) * 120"
            />
          }
        </div>

        <div class="pf-foot" appReveal>
          <p class="pf-note">
            <lucide-icon [img]="icons.Info" [size]="18" aria-hidden="true" />
            {{ 'projectsSection.note' | translate }}
          </p>
          <a class="btn btn--dark" routerLink="/projects">
            {{ 'common.viewAllProjects' | translate }}
            <lucide-icon
              class="btn__icon"
              [img]="icons.ArrowRight"
              [size]="18"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .head {
      display: grid;
      gap: 1.25rem;
    }
    .pf-grid {
      display: grid;
      gap: 3rem 1.5rem;
    }
    @media (min-width: 768px) {
      .pf-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        row-gap: 4rem;
      }
      .pf-grid__item:nth-child(1) {
        grid-column: 1 / span 7;
      }
      .pf-grid__item:nth-child(2) {
        grid-column: 9 / span 4;
        margin-top: 6rem;
      }
      .pf-grid__item:nth-child(3) {
        grid-column: 1 / span 5;
      }
      .pf-grid__item:nth-child(4) {
        grid-column: 6 / span 7;
      }
    }
    .pf-foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem 3rem;
      margin-top: clamp(3rem, 2rem + 3vw, 5rem);
      padding-top: 2rem;
      border-top: 1px solid var(--color-border);
    }
    .pf-note {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      max-width: 60ch;
      color: var(--color-text-muted);
      font-size: var(--fs-small);
    }
    .pf-note lucide-icon {
      flex: none;
      margin-top: 0.2rem;
      color: var(--color-yellow-pressed);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeProjects {
  readonly featured = PROJECT_SHOWCASE.slice(0, 4);
  readonly shapes = ['standard', 'tall', 'square', 'wide'] as const;
  readonly icons = { ArrowRight, Info };
}
