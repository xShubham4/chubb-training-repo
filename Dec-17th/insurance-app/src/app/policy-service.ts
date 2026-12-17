import { Injectable } from '@angular/core';

export interface Policy {
  id: number;
  name: string;
  policyNumber: string;
  premium: number;
  discount: number;
  startDate: Date;
}

@Injectable({ providedIn: 'root' })
export class PolicyService {
  private policies: Policy[] = [
    { id: 1, name: 'Health Insurance', policyNumber: '123456789012', premium: 8000, discount: 25, startDate: new Date(2026, 0, 15) },
    { id: 2, name: 'Life Insurance', policyNumber: '987654321098', premium: 5000, discount: 20, startDate: new Date(2026, 2, 1) },
    { id: 3, name: 'Vehicle Insurance', policyNumber: '456789123045', premium: 2000, discount: 15, startDate: new Date(2026, 5, 10) }
  ];

  getPolicies(): Policy[] {
    return this.policies;
  }

  getPolicyById(id: number): Policy | undefined {
    return this.policies.find(policy => policy.id === id);
  }
}