import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // salary = 85000;

  // increaseSalary() {
  //   this.salary = this.salary + 5000;
  // }

  // decreaseSalary() {
  //   this.salary = this.salary - 5000;
  // }

  // resetSalary() {
  //   this.salary = 85000;
  // }

employeeId = 101;
employeeName = 'Rahul Sharma';
designation = 'Software Architect';
experience = 18;
salary = 85000;
department = 'IT';

updateEmployeeDetails() {
  console.log('Employee details updated successfully');
}
}