import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { GlobalErrorHandler } from './core/globalErrorHandler/global-error-handler';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { environment } from '../environments/environment';

//Firebase Imports
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getAuth, provideAuth } from '@angular/fire/auth';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),

    { provide: ErrorHandler, useClass: GlobalErrorHandler },

    // Firebase
    provideFirebaseApp(()=> initializeApp(environment.firebase)),
    provideFirestore(()=> getFirestore()),
    provideAuth(() => getAuth()),
  ]
};
