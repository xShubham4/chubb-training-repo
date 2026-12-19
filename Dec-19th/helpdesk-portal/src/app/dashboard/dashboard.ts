import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from '../auth';
import { Profile } from '../user-store';

@Component({
  imports: [RouterLink, RouterOutlet],
  templateUrl: './dashboard.html'
})
export class Dashboard {

  private auth = inject(Auth);
  private route = inject(ActivatedRoute);

  isAdmin = computed(() => this.auth.role() === 'admin');

  profile = this.route.snapshot.data['profile'] as Profile;

}