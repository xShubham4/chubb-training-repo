import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-employee-experience',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-experience.html',
  styleUrl: './employee-experience.css'
})
export class EmployeeExperience {

  submitted = false;

  employeeForm = new FormGroup({

    employeeName: new FormControl('', Validators.required),

    email: new FormControl('', [Validators.required, Validators.email]),

    experiences: new FormArray([
      this.createExperience()
    ])

  });

  get experiences() {
    return this.employeeForm.controls.experiences;
  }

  get totalCompanies(): number {
    return this.experiences.length;
  }

  get totalExperience(): number {
    let totalYears = 0;

    for (const experienceGroup of this.experiences.controls) {
      totalYears += Number(experienceGroup.controls.yearsOfExperience.value) || 0;
    }

    return totalYears;
  }

  createExperience() {
    return new FormGroup({
      companyName: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      yearsOfExperience: new FormControl(0, [Validators.required, Validators.min(0)]),
      previousSalary: new FormControl(0, [Validators.required, Validators.min(0)])
    });
  }

  addExperience() {
    this.experiences.push(this.createExperience());
    this.submitted = false;
  }

  removeExperience(experienceIndex: number) {
    this.experiences.removeAt(experienceIndex);
    this.submitted = false;
  }

  submitForm() {
    if (this.employeeForm.valid && this.experiences.length > 0) {
      console.log(this.employeeForm.value);
      this.submitted = true;
    }
  }

}