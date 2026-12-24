import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ChevronRight, LucideAngularModule } from 'lucide-angular';

import type { ImageKey } from '../../../core/config/images';
import { Photo } from '../photo/photo';

export interface Breadcrumb {
  /** Translation key, or literal text when `raw` is true. */
  label: string;
  link?: string | readonly string[];
  raw?: boolean;
}

/** Dark page header shared by all inner pages (sits under the transparent header). */
@Component({
  selector: 'app-page-hero',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, Photo],
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>();
  readonly lead = input<string>();
  readonly image = input<ImageKey>();
  readonly number = input<string>();
  readonly breadcrumbs = input<readonly Breadcrumb[]>([]);
  readonly size = input<'default' | 'large'>('default');

  readonly ChevronRight = ChevronRight;
}
