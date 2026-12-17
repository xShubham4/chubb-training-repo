import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PolicyService } from '../policy-service';

@Component({
  selector: 'app-policy-details',
  imports: [RouterLink],
  templateUrl: './policy-details.html'
})
export class PolicyDetails {
  private route = inject(ActivatedRoute);
  private policyService = inject(PolicyService);
  private policyId = Number(this.route.snapshot.paramMap.get('id'));

  policy = this.policyService.getPolicyById(this.policyId);
}