import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Info, LucideAngularModule } from 'lucide-angular';

import { projectsByService } from '../../core/data/projects.data';
import { SERVICES } from '../../core/data/services.data';
import type { ServiceKey } from '../../core/models/content.models';
import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects-page',
  imports: [TranslatePipe, LucideAngularModule, PageHero, ProjectCard, CtaBand, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsPage {
  readonly services = SERVICES;
  readonly filter = signal<ServiceKey | null>(null);
  readonly projects = computed(() => projectsByService(this.filter()));
  readonly shapes = ['tall', 'standard', 'standard', 'tall', 'wide', 'standard'] as const;
  readonly Info = Info;

  constructor() {
    inject(SeoService).set({
      title: 'seo.projects.title',
      description: 'seo.projects.description',
    });
  }

  select(key: ServiceKey | null): void {
    this.filter.set(key);
  }
}
