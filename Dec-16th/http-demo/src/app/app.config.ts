// import { ApplicationConfig } from '@angular/core';

// import {
//   provideHttpClient,
//   withInterceptors
// } from '@angular/common/http';

// import { loggingInterceptor } from './logging-interceptor';
// import { headerInterceptor } from './header-interceptor';
// import { errorInterceptor } from './error-interceptor';

// export const appConfig: ApplicationConfig = {

//   providers: [

//     provideHttpClient(

//       withInterceptors([loggingInterceptor, headerInterceptor, errorInterceptor])

//     )

//   ]

// };
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { loggingInterceptor } from './logging-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([loggingInterceptor]))
  ]
};