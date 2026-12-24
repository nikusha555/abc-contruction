import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

/** Mirrors the backend `contact_requests` table (status is set by the server). */
export interface ContactRequestPayload {
  fullName: string;
  companyName: string | null;
  phone: string;
  email: string;
  serviceType: string;
  projectLocation: string;
  message: string;
}

/**
 * Sends contact requests to the API.
 * NOTE: the backend endpoint (POST /api/contact-requests) is not implemented yet;
 * until it is, submissions fail and the form shows its error state.
 */
@Injectable({ providedIn: 'root' })
export class ContactApiService {
  private readonly http = inject(HttpClient);

  submit(payload: ContactRequestPayload): Observable<unknown> {
    return this.http.post(`${environment.apiUrl}/contact-requests`, payload);
  }
}
