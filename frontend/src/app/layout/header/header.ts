import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';
import { filter } from 'rxjs';

import { MAIN_NAV } from '../../core/config/site.config';
import { LanguageSwitcher } from '../../shared/components/language-switcher/language-switcher';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, TranslatePipe, LucideAngularModule, LanguageSwitcher],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Header {
  private readonly document = inject(DOCUMENT);

  readonly nav = MAIN_NAV;
  readonly icons = { ArrowRight };
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    inject(Router)
      .events.pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.closeMenu());

    effect(() => {
      this.document.documentElement.classList.toggle('has-overlay', this.menuOpen());
    });

    afterNextRender(() => {
      const view = this.document.defaultView;
      if (!view) {
        return;
      }
      const onScroll = () => this.scrolled.set(view.scrollY > 24);
      onScroll();
      view.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => view.removeEventListener('scroll', onScroll));
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
