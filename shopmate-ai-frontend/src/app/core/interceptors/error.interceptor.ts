import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

function friendlyMessageFor(error: HttpErrorResponse): string {
  // Spring's default error body (ProblemDetail) carries a human-readable
  // "detail" — e.g. "Invalid email or password" — prefer it when present.
  const backendDetail = (error.error as { detail?: string; message?: string } | null)?.detail
    ?? (error.error as { detail?: string; message?: string } | null)?.message;
  if (backendDetail && error.status < 500) {
    return backendDetail;
  }

  if (error.status === 0) {
    return 'Oops! Our shopping assistant is temporarily unavailable.';
  }
  if (error.status === 401) {
    return 'Invalid email or password.';
  }
  if (error.status === 404) {
    return 'We could not find what you were looking for.';
  }
  if (error.status >= 500) {
    return 'Something went wrong on our end. Please try again.';
  }
  if (error.status === 400) {
    return 'That request could not be processed. Please check the details and try again.';
  }
  return 'Something unexpected happened. Please try again.';
}

/**
 * Centralized error handling: logs the raw error for debugging and
 * rethrows an Error carrying a friendlyMessage so components never
 * have to render a raw HttpErrorResponse or stack trace.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        console.error(`[HTTP ${error.status}] ${req.method} ${req.url}`, error);
        const friendlyMessage = friendlyMessageFor(error);
        return throwError(() => Object.assign(new Error(friendlyMessage), { friendlyMessage, status: error.status }));
      }
      return throwError(() => error);
    }),
  );
};
