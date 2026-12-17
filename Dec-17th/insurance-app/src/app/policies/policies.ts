import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PolicyService } from '../policy-service';

@Component({
  selector: 'app-policies',
  imports: [FormsModule, RouterLink],
  templateUrl: './policies.html'
})
export class Policies {
  private policyService = inject(PolicyService);
  searchText = '';

  get filteredPolicies() {
    const search = this.searchText.toLowerCase();
    return this.policyService.getPolicies()
      .filter(policy => policy.name.toLowerCase().includes(search));
  }
}