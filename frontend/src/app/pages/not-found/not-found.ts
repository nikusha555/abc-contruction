import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { SeoService } from '../../core/seo/seo.service';
import { NotFoundContent } from '../../shared/components/not-found-content/not-found-content';

@Component({
  selector: 'app-not-found',
  imports: [NotFoundContent],
  template: `<app-not-found-content />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  constructor() {
    inject(SeoService).set({
      title: 'seo.notFound.title',
      description: 'seo.notFound.description',
    });
  }
}
