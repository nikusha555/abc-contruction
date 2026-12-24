import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowLeft, ArrowRight, LucideAngularModule } from 'lucide-angular';

import { projectsByService } from '../../core/data/projects.data';
import { findServiceBySlug, SERVICES } from '../../core/data/services.data';
import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { NotFoundContent } from '../../shared/components/not-found-content/not-found-content';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-service-detail',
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
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceDetail {
  /** Route parameter (component input binding). */
  readonly slug = input<string>();

  readonly service = computed(() => findServiceBySlug(this.slug()));
  readonly index = computed(() => SERVICES.findIndex((s) => s.slug === this.slug()));
  readonly previous = computed(() => {
    const i = this.index();
    return i > 0 ? SERVICES[i - 1] : SERVICES[SERVICES.length - 1];
  });
  readonly next = computed(() => {
    const i = this.index();
    return SERVICES[(i + 1) % SERVICES.length];
  });
  readonly others = computed(() => SERVICES.filter((s) => s.slug !== this.slug()));
  readonly related = computed(() => {
    const service = this.service();
    return service ? projectsByService(service.key).slice(0, 2) : [];
  });

  readonly icons = { ArrowLeft, ArrowRight };

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const service = this.service();
      if (service) {
        seo.set({
          title: `services.items.${service.key}.title`,
          description: `services.items.${service.key}.short`,
        });
      } else {
        seo.set({ title: 'seo.notFound.title', description: 'seo.notFound.description' });
      }
    });
  }
}
