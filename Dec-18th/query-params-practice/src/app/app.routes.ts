// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Payroll } from './payroll/payroll';
// import { Reports } from './reports/reports';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'payroll', component: Payroll },

//   { path: 'reports', component: Reports }

// ];


// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',
//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports)
//   }

// ];

// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',
//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports)
//   }

// ];
// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';
// import { reportsResolver } from './reports-resolver';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',

//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports),

//     resolve: {
//       reportData: reportsResolver
//     }
//   }

// ];
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { reportsResolver } from './reports-resolver';
import { Admin } from './admin/admin';
import { AccessDenied } from './access-denied/access-denied';
import { adminGuard } from './admin-guard';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',

    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports),

    resolve: {
      reportData: reportsResolver
    }
  },

  {
  path: 'admin',
  component: Admin,
  canActivate: [adminGuard]
  },

  {
    path: 'access-denied',
    component: AccessDenied
  }

];