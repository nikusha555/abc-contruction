import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowUpRight, LucideAngularModule } from 'lucide-angular';

import { findServiceByKey } from '../../../core/data/services.data';
import type { ProjectShowcaseItem } from '../../../core/models/content.models';
import { Photo } from '../photo/photo';

/** Portfolio card. `shape` controls the image proportion for editorial grids. */
@Component({
  selector: 'app-project-card',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, Photo],
  template: `
    <a class="card" [routerLink]="['/projects', project().slug]">
      <div class="card__frame">
        <app-photo
          class="card__media"
          [class]="'card__media--' + shape()"
          [image]="project().images[0]"
          [sizes]="sizes()"
          [showNote]="project().illustrative"
        />
        <span class="card__go" aria-hidden="true">
          <lucide-icon [img]="ArrowUpRight" [size]="22" />
        </span>
      </div>
      <div class="card__meta">
        <span class="card__cat">{{ 'services.items.' + serviceKey() + '.title' | translate }}</span>
        <h3 class="card__title">
          {{ 'projects.showcase.' + project().key + '.title' | translate }}
        </h3>
      </div>
    </a>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
    .card {
      display: grid;
      gap: 1.25rem;
      text-decoration: none;
      color: inherit;
    }
    .card__frame {
      position: relative;
      overflow: hidden;
    }
    .card__media {
      aspect-ratio: 4 / 3;
    }
    .card__media--tall {
      aspect-ratio: 4 / 5;
    }
    .card__media--wide {
      aspect-ratio: 16 / 9;
    }
    .card__media--square {
      aspect-ratio: 1;
    }
    .card:hover .card__media ::ng-deep img {
      transform: scale(1.05);
    }
    .card__go {
      position: absolute;
      top: 0;
      right: 0;
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      background: var(--color-yellow);
      color: var(--color-black);
      transform: translate(100%, -100%);
      transition: transform var(--dur-base) var(--ease-out);
    }
    .card:hover .card__go,
    .card:focus-visible .card__go {
      transform: none;
    }
    .card__meta {
      display: grid;
      gap: 0.5rem;
    }
    .card__cat {
      font-size: var(--fs-label);
      font-weight: 700;
      letter-spacing: var(--tracking-label);
      text-transform: uppercase;
      color: var(--color-text-muted);
    }
    :host-context(.section--dark) .card__cat {
      color: var(--color-on-dark-muted);
    }
    .card__title {
      font-size: var(--fs-h3);
      transition: color var(--dur-fast) var(--ease-out);
    }
    .card:hover .card__title {
      text-decoration: underline;
      text-decoration-color: var(--color-yellow);
      text-decoration-thickness: 2px;
      text-underline-offset: 0.25em;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<ProjectShowcaseItem>();
  readonly shape = input<'standard' | 'tall' | 'wide' | 'square'>('standard');
  readonly sizes = input('(min-width: 1024px) 50vw, 100vw');

  readonly serviceKey = computed(() => findServiceByKey(this.project().service).key);
  readonly ArrowUpRight = ArrowUpRight;
}
