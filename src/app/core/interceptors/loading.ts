import { Injectable, inject } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { finalize, catchError } from 'rxjs/operators';
// import { ToastService } from '../../shared/toast.service'; // optional toast wrapper

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  // optional: show global loader via a service or signal
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // start loader (implement your loader service or signal)
    window.dispatchEvent(new CustomEvent('http:started'));

    return next.handle(req).pipe(
      catchError((err: unknown) => {
        if (err instanceof HttpErrorResponse) {
          // show toast
          window.dispatchEvent(new CustomEvent('http:error', { detail: err.message || err.statusText }));
        }
        return throwError(() => err);
      }),
      finalize(() => {
        // stop loader
        window.dispatchEvent(new CustomEvent('http:finished'));
      })
    );
  }
}

// Provide interceptor via AppConfig or AppModule providers
export const loadingInterceptorProvider = {
  provide: HTTP_INTERCEPTORS,
  useClass: LoadingInterceptor,
  multi: true
};
