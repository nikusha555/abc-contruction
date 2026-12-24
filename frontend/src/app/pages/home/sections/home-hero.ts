import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ArrowDown, ArrowRight, LucideAngularModule } from 'lucide-angular';

import { SERVICES } from '../../../core/data/services.data';
import { Photo } from '../../../shared/components/photo/photo';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, Photo],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeHero {
  readonly services = SERVICES;
  readonly icons = { ArrowRight, ArrowDown };
}
