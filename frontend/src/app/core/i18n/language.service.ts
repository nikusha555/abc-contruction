import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, REQUEST, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, tap } from 'rxjs';

import {
  DEFAULT_LANGUAGE,
  isLanguageCode,
  LANGUAGE_COOKIE,
  LanguageCode,
  LANGUAGES,
  LanguageOption,
} from './languages';

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

/**
 * Owns the active language.
 * The choice is persisted in a cookie so that server-side rendering produces
 * the same language as the client (no flash, no hydration mismatch).
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly request = inject(REQUEST, { optional: true });

  private readonly currentLanguage = signal<LanguageCode>(DEFAULT_LANGUAGE);

  /** Active language; updates only after its translations are loaded. */
  readonly current = this.currentLanguage.asReadonly();
  readonly languages = LANGUAGES;

  /** Resolves the initial language and loads its translations (used as an app initializer). */
  init(): Observable<unknown> {
    return this.apply(this.detect());
  }

  use(code: LanguageCode): void {
    if (code === this.currentLanguage()) {
      return;
    }
    this.persist(code);
    this.apply(code).subscribe();
  }

  option(code: LanguageCode = this.currentLanguage()): LanguageOption {
    return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0];
  }

  private apply(code: LanguageCode): Observable<unknown> {
    this.document.documentElement.lang = code;
    return this.translate.use(code).pipe(tap(() => this.currentLanguage.set(code)));
  }

  private detect(): LanguageCode {
    const cookieHeader = this.isBrowser
      ? this.document.cookie
      : (this.request?.headers.get('cookie') ?? '');
    const fromCookie = readCookie(cookieHeader, LANGUAGE_COOKIE);
    return isLanguageCode(fromCookie) ? fromCookie : DEFAULT_LANGUAGE;
  }

  private persist(code: LanguageCode): void {
    if (!this.isBrowser) {
      return;
    }
    this.document.cookie = `${LANGUAGE_COOKIE}=${code}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
  }
}

function readCookie(header: string, name: string): string | null {
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}
