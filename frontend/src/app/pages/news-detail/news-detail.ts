import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';

import { findNewsBySlug } from '../../core/data/news.data';
import { LanguageService } from '../../core/i18n/language.service';
import { SeoService } from '../../core/seo/seo.service';
import { NotFoundContent } from '../../shared/components/not-found-content/not-found-content';
import { PageHero } from '../../shared/components/page-hero/page-hero';

@Component({
  selector: 'app-news-detail',
  imports: [DatePipe, RouterLink, TranslatePipe, LucideAngularModule, PageHero, NotFoundContent],
  template: `
    @if (article(); as a) {
      <app-page-hero
        eyebrow="newsDetail.eyebrow"
        [title]="a.title"
        [breadcrumbs]="[
          { label: 'nav.news', link: '/news' },
          { label: a.title, raw: true },
        ]"
      >
        <time class="date" [attr.datetime]="a.publishedAt">
          {{ a.publishedAt | date: 'longDate' : undefined : language() }}
        </time>
      </app-page-hero>
      <article class="section section--white">
        <div class="container container--narrow article">
          @if (a.coverImage; as cover) {
            <img class="article__cover" [src]="cover" alt="" />
          }
          <p class="article__lead">{{ a.excerpt }}</p>
          <div class="article__content">{{ a.content }}</div>
          <a class="link-arrow" routerLink="/news">
            <lucide-icon [img]="ArrowLeft" [size]="18" aria-hidden="true" />
            {{ 'common.backToNews' | translate }}
          </a>
        </div>
      </article>
    } @else {
      <app-not-found-content
        title="newsDetail.notFoundTitle"
        text="newsDetail.notFoundText"
        backLink="/news"
        backLabel="common.backToNews"
      />
    }
  `,
  styles: `
    .date {
      font-weight: 600;
      color: rgb(255 255 255 / 0.72);
    }
    .article {
      display: grid;
      gap: 2rem;
      justify-items: start;
    }
    .article__cover {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }
    .article__lead {
      font-size: var(--fs-lead);
      font-weight: 500;
    }
    .article__content {
      color: var(--color-text-muted);
      white-space: pre-line;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsDetail {
  readonly slug = input<string>();
  readonly article = computed(() => findNewsBySlug(this.slug()));
  readonly language = inject(LanguageService).current;
  readonly ArrowLeft = ArrowLeft;

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const article = this.article();
      seo.set(
        article
          ? {
              title: 'seo.newsArticle.title',
              description: 'seo.newsArticle.description',
              params: { title: article.title, excerpt: article.excerpt },
            }
          : { title: 'seo.notFound.title', description: 'seo.notFound.description' },
      );
    });
  }
}
