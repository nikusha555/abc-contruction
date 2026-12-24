import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, LucideAngularModule, Newspaper } from 'lucide-angular';

import { NEWS } from '../../core/data/news.data';
import { LanguageService } from '../../core/i18n/language.service';
import { SeoService } from '../../core/seo/seo.service';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-news-page',
  imports: [
    DatePipe,
    RouterLink,
    TranslatePipe,
    LucideAngularModule,
    PageHero,
    CtaBand,
    RevealDirective,
  ],
  templateUrl: './news.html',
  styleUrl: './news.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsPage {
  readonly articles = NEWS;
  readonly language = inject(LanguageService).current;
  readonly icons = { ArrowRight, Newspaper };

  constructor() {
    inject(SeoService).set({ title: 'seo.news.title', description: 'seo.news.description' });
  }
}
