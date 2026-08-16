import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

/**
 * Thin wrapper around HttpClient that always targets the API Gateway
 * (environment.apiBaseUrl). No feature service should build a URL to
 * an individual microservice port directly — everything goes through
 * this class so the gateway stays the single integration point.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  get<T>(path: string, params?: Record<string, unknown>): Observable<T> {
    return this.http.get<T>(this.baseUrl + path, { params: this.buildParams(params) });
  }

  post<T>(path: string, body: unknown = null, params?: Record<string, unknown>): Observable<T> {
    return this.http.post<T>(this.baseUrl + path, body, { params: this.buildParams(params) });
  }

  put<T>(path: string, body: unknown = null, params?: Record<string, unknown>): Observable<T> {
    return this.http.put<T>(this.baseUrl + path, body, { params: this.buildParams(params) });
  }

  delete<T>(path: string, params?: Record<string, unknown>): Observable<T> {
    return this.http.delete<T>(this.baseUrl + path, { params: this.buildParams(params) });
  }

  private buildParams(params?: Record<string, unknown>): HttpParams {
    let httpParams = new HttpParams();
    if (!params) {
      return httpParams;
    }
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') {
        httpParams = httpParams.set(key, String(value));
      }
    }
    return httpParams;
  }
}
