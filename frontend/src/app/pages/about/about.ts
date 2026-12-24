import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowUpRight, LucideAngularModule } from 'lucide-angular';

import { SERVICES } from '../../core/data/services.data';
import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { ValuesSection } from '../../shared/components/values-section/values-section';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [
    RouterLink,
    TranslatePipe,
    LucideAngularModule,
    PageHero,
    Photo,
    ValuesSection,
    CtaBand,
    RevealDirective,
  ],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  readonly services = SERVICES;
  readonly steps = ['request', 'assessment', 'execution', 'handover'] as const;
  readonly ArrowUpRight = ArrowUpRight;

  constructor() {
    inject(SeoService).set({ title: 'seo.about.title', description: 'seo.about.description' });
  }
}
