import { Injectable, signal, computed } from '@angular/core';

export interface Profile {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserStore {

  profile = signal<Profile | null>(null);

  username = computed(() => this.profile()?.username ?? '');

  clear() {
    this.profile.set(null);
  }

}