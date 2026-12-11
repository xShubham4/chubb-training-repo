import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  activatedRoute = inject(ActivatedRoute);

  router = inject(Router); // Dep Injection

  employeeId = this.activatedRoute.snapshot.paramMap.get('id');

  goBack() {
    this.router.navigate(['/employees']);
  }

}