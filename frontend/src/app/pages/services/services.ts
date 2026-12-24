import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

import { SERVICES } from '../../core/data/services.data';
import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-services-page',
  imports: [
    RouterLink,
    TranslatePipe,
    LucideAngularModule,
    PageHero,
    Photo,
    CtaBand,
    RevealDirective,
  ],
  templateUrl: './services.html',
  styleUrl: './services.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesPage {
  readonly services = SERVICES;
  readonly ArrowRight = ArrowRight;

  constructor() {
    inject(SeoService).set({
      title: 'seo.services.title',
      description: 'seo.services.description',
    });
  }
}
