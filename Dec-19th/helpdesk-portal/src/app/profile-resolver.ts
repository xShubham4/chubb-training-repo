import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of, tap } from 'rxjs';
import { Auth } from './auth';
import { Profile, UserStore } from './user-store';

export const profileResolver: ResolveFn<Profile | RedirectCommand> = () => {

  const http = inject(HttpClient);
  const auth = inject(Auth);
  const router = inject(Router);
  const userStore = inject(UserStore);

  return http.get<Profile>('https://dummyjson.com/auth/me').pipe(

    tap(profile => userStore.profile.set(profile)),

    catchError(() => {

      auth.logout();
      userStore.clear();

      return of(new RedirectCommand(router.parseUrl('/login')));

    })

  );

};