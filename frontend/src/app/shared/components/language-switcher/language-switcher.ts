import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-language-switcher',
  imports: [TranslatePipe],
  template: `
    <div class="switcher" role="group" [attr.aria-label]="'header.language' | translate">
      @for (language of languages; track language.code) {
        <button
          type="button"
          class="switcher__btn"
          [class.is-active]="language.code === current()"
          [attr.aria-pressed]="language.code === current()"
          [attr.lang]="language.code"
          [attr.title]="language.name"
          (click)="select(language.code)"
        >
          <span aria-hidden="true">{{
            variant() === 'full' ? language.name : language.short
          }}</span>
          <span class="visually-hidden">{{ language.name }}</span>
        </button>
      }
    </div>
  `,
  styles: `
    .switcher {
      display: flex;
      align-items: center;
    }
    .switcher__btn {
      position: relative;
      padding: 0.5rem 0.625rem;
      border: 0;
      background: none;
      font-size: 0.8125rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: inherit;
      opacity: 0.62;
      transition: opacity var(--dur-fast) var(--ease-out);
    }
    .switcher__btn::after {
      content: '';
      position: absolute;
      left: 0.625rem;
      right: 0.625rem;
      bottom: 0.25rem;
      height: 2px;
      background: var(--color-yellow);
      transform: scaleX(0);
      transition: transform var(--dur-base) var(--ease-out);
    }
    .switcher__btn:hover {
      opacity: 1;
    }
    .switcher__btn.is-active {
      opacity: 1;
    }
    .switcher__btn.is-active::after {
      transform: scaleX(1);
    }
    :host-context(.switcher--full) .switcher {
      gap: 0.5rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitcher {
  private readonly languageService = inject(LanguageService);

  readonly variant = input<'short' | 'full'>('short');
  readonly languages = this.languageService.languages;
  readonly current = this.languageService.current;

  select(code: (typeof this.languages)[number]['code']): void {
    this.languageService.use(code);
  }
}
