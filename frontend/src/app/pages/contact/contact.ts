import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  LucideAngularModule,
  Mail,
  MapPin,
  Phone,
} from 'lucide-angular';
import { finalize } from 'rxjs';

import { ContactApiService } from '../../core/api/contact-api.service';
import { SITE } from '../../core/config/site.config';
import { findServiceBySlug, SERVICES } from '../../core/data/services.data';
import { SeoService } from '../../core/seo/seo.service';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { RevealDirective } from '../../shared/directives/reveal.directive';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

const PHONE_PATTERN = /^[+\d][\d\s()-]{5,24}$/;

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, TranslatePipe, LucideAngularModule, PageHero, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact implements OnInit {
  private readonly api = inject(ContactApiService);
  private readonly fb = inject(NonNullableFormBuilder);

  /** Optional `?service=<slug>` query parameter used to preselect a service. */
  readonly service = input<string>();

  readonly services = SERVICES;
  readonly site = SITE;
  readonly state = signal<SubmitState>('idle');
  readonly icons = { ArrowRight, CircleAlert, CircleCheck, Mail, MapPin, Phone };

  readonly form = this.fb.group({
    fullName: ['', [Validators.required, Validators.maxLength(150)]],
    companyName: ['', [Validators.maxLength(200)]],
    phone: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    serviceType: ['', [Validators.required]],
    projectLocation: ['', [Validators.required, Validators.maxLength(255)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]],
  });

  constructor() {
    inject(SeoService).set({ title: 'seo.contact.title', description: 'seo.contact.description' });
  }

  ngOnInit(): void {
    const preselected = findServiceBySlug(this.service());
    if (preselected) {
      this.form.controls.serviceType.setValue(preselected.slug);
    }
  }

  showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  errorKey(name: keyof typeof this.form.controls): string {
    const errors = this.form.controls[name].errors ?? {};
    if (errors['required']) return 'contact.form.errors.required';
    if (errors['email']) return 'contact.form.errors.email';
    if (errors['pattern']) return 'contact.form.errors.phone';
    if (errors['minlength']) return 'contact.form.errors.minlength';
    if (errors['maxlength']) return 'contact.form.errors.maxlength';
    return 'contact.form.errors.invalid';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.state.set('sending');
    this.api
      .submit({
        ...value,
        fullName: value.fullName.trim(),
        companyName: value.companyName.trim() || null,
      })
      .pipe(finalize(() => this.state.update((s) => (s === 'sending' ? 'error' : s))))
      .subscribe({
        next: () => {
          this.state.set('success');
          this.form.reset();
        },
        error: () => this.state.set('error'),
      });
  }

  reset(): void {
    this.state.set('idle');
  }
}
