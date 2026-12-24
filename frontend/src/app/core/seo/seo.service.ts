import { effect, inject, Injectable, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

import { SITE } from '../config/site.config';
import { LanguageService } from '../i18n/language.service';
import { LanguageCode } from '../i18n/languages';

export interface PageSeo {
  /** Translation key for the page title. */
  title: string;
  /** Translation key for the meta description. */
  description: string;
  /** Interpolation parameters, or already-translated values when `raw` is true. */
  params?: Record<string, string>;
  /** Home page shows the brand first. */
  brandFirst?: boolean;
}

/** Sets translated <title> and meta tags; re-applies automatically on language change. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly translate = inject(TranslateService);
  private readonly language = inject(LanguageService);

  private readonly page = signal<PageSeo | null>(null);

  constructor() {
    effect(() => {
      const page = this.page();
      const language = this.language.current();
      if (page) {
        this.apply(page, language);
      }
    });
  }

  set(page: PageSeo): void {
    this.page.set(page);
  }

  private apply(page: PageSeo, language: LanguageCode): void {
    const pageTitle = this.translate.instant(page.title, page.params) as string;
    const description = this.translate.instant(page.description, page.params) as string;
    const fullTitle = page.brandFirst
      ? `${SITE.name} — ${pageTitle}`
      : `${pageTitle} | ${SITE.name}`;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.name });
    this.meta.updateTag({
      property: 'og:locale',
      content: this.language.option(language).locale,
    });
  }
}
