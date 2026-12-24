import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, Info, LucideAngularModule } from 'lucide-angular';

import { findProjectBySlug, PROJECT_SHOWCASE } from '../../core/data/projects.data';
import { findServiceByKey } from '../../core/data/services.data';
import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { NotFoundContent } from '../../shared/components/not-found-content/not-found-content';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-project-detail',
  imports: [
    RouterLink,
    TranslatePipe,
    LucideAngularModule,
    PageHero,
    Photo,
    ProjectCard,
    CtaBand,
    NotFoundContent,
    RevealDirective,
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  readonly slug = input<string>();

  readonly project = computed(() => findProjectBySlug(this.slug()));
  readonly service = computed(() => {
    const project = this.project();
    return project ? findServiceByKey(project.service) : undefined;
  });
  readonly gallery = computed(() => this.project()?.images.slice(1) ?? []);
  readonly related = computed(() =>
    PROJECT_SHOWCASE.filter((p) => p.slug !== this.slug()).slice(0, 2),
  );

  readonly icons = { ArrowRight, Info };

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const project = this.project();
      if (project) {
        seo.set({
          title: `projects.showcase.${project.key}.title`,
          description: `projects.showcase.${project.key}.summary`,
        });
      } else {
        seo.set({ title: 'seo.notFound.title', description: 'seo.notFound.description' });
      }
    });
  }
}
