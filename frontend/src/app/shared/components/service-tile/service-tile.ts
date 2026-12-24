import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowUpRight, LucideAngularModule } from 'lucide-angular';

import type { ServiceItem } from '../../../core/models/content.models';
import { Photo } from '../photo/photo';

/**
 * Service presentation with three compositions:
 * - feature: full-bleed photo with overlaid text (large tile)
 * - row: photo beside text (horizontal tile)
 * - standard: photo above text
 */
@Component({
  selector: 'app-service-tile',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, Photo],
  templateUrl: './service-tile.html',
  styleUrl: './service-tile.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"tile tile--" + variant()' },
})
export class ServiceTile {
  readonly service = input.required<ServiceItem>();
  readonly variant = input<'feature' | 'row' | 'standard'>('standard');
  readonly sizes = input('(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw');

  readonly ArrowUpRight = ArrowUpRight;
}
