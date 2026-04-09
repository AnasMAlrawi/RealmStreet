import { ErrorHandler, Injectable, Injector, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private injector = inject(Injector);

  handleError(error: unknown): void {
    console.error('[GlobalErrorHandler]', error);
    try {
      this.injector.get(Router).navigate(['/error']);
    } catch {
      window.location.href = '/error';
    }
  }
}
