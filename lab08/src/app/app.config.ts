import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // zadanie 5: withComponentInputBinding() przekazuje parametry trasy do wejść input() komponentów
    provideRouter(routes, withComponentInputBinding()),
    provideClientHydration(),
  ],
};
