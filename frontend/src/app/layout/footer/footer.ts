import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import {
  Facebook,
  Instagram,
  Linkedin,
  LucideAngularModule,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-angular';

import { MAIN_NAV, SITE } from '../../core/config/site.config';
import { SERVICES } from '../../core/data/services.data';
import { LanguageSwitcher } from '../../shared/components/language-switcher/language-switcher';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe, LucideAngularModule, LanguageSwitcher],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly nav = MAIN_NAV;
  readonly services = SERVICES;
  readonly site = SITE;
  readonly year = new Date().getFullYear();
  readonly icons = { Phone, Mail, MapPin };
  readonly socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    linkedin: Linkedin,
    youtube: Youtube,
  };
}
