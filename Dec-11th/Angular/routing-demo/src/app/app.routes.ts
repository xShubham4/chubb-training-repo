import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { About } from './about/about';
import { EmployeeList } from './employee-list/employee-list';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'employees', component: Employees },
  { path: 'employees/:id', component: EmployeeList },
  { path: 'about', component: About },
  { path: '**', component: Notfound }
];