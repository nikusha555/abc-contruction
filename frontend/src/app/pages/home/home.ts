import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { ValuesSection } from '../../shared/components/values-section/values-section';
import { HomeHero } from './sections/home-hero';
import { HomeIntro } from './sections/home-intro';
import { HomeProjects } from './sections/home-projects';
import { HomeServices } from './sections/home-services';

@Component({
  selector: 'app-home',
  imports: [HomeHero, HomeIntro, HomeServices, ValuesSection, HomeProjects, CtaBand],
  template: `
    <app-home-hero />
    <app-home-intro />
    <app-home-services />
    <app-values-section />
    <app-home-projects />
    <app-cta-band />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  constructor() {
    inject(SeoService).set({
      title: 'seo.home.title',
      description: 'seo.home.description',
      brandFirst: true,
    });
  }
}
