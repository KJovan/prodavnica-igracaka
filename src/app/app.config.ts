import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { rute } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(rute)
  ]
};
