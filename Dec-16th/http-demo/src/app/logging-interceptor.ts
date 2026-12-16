// import {
//   HttpInterceptorFn,
//   HttpResponse
// } from '@angular/common/http';

// import { tap } from 'rxjs';

// export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

//   console.log('Request URL:', req.url);

//   console.log('Request Method:', req.method);

//   return next(req).pipe(

//     tap(event => {

//       if (event instanceof HttpResponse) {

//         console.log('Response Status:', event.status);

//         console.log('Response Body:', event.body);

//       }

//     })

//   );

// };
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {

  const startTime = Date.now();

  return next(req).pipe(

    tap(event => {

      if (event instanceof HttpResponse) {

        const executionTime = Date.now() - startTime;
        const path = new URL(req.url, location.origin).pathname;

        console.log(
          `${req.method} ${path} completed in ${executionTime} ms`
        );

      }

    })

  );

};