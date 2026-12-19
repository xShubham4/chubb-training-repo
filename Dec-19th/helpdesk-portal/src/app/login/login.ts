import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  templateUrl: './login.html'
})
export class Login {

  private auth = inject(Auth);
  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal('');

  submit(username: string, password: string) {

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.auth.login(username, password).subscribe({

      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/dashboard']);
      },

      error: error => {
        this.isLoading.set(false);
        this.errorMessage.set(error?.error?.message ?? 'Login failed. Please try again.');
      }

    });

  }

}