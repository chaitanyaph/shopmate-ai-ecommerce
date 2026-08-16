import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError, timeout } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

/**
 * Talks to POST /api/ai/chat. The endpoint currently returns a plain
 * text body (Spring writes the String return type as text/plain), so
 * responseType is forced to 'text' — using the default 'json'
 * responseType would make Angular try to JSON.parse a non-JSON body
 * and surface a false error even on a 200 response.
 */
@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  sendMessage(message: string): Observable<string> {
    return this.http
      .post(`${this.baseUrl}/api/ai/chat`, { message }, { responseType: 'text' })
      .pipe(
        timeout(45000),
        catchError((err) => {
          if (err?.name === 'TimeoutError') {
            return throwError(() => new Error('The assistant is taking longer than expected. Please try again.'));
          }
          return throwError(() => err);
        }),
      );
  }
}
