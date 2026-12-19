import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';
import { profileResolver } from './profile-resolver';
import { ticketResolver } from './ticket-resolver';
import { Home } from './home/home';
import { Login } from './login/login';
import { Admin } from './admin/admin';
import { AccessDenied } from './access-denied/access-denied';
import { Dashboard } from './dashboard/dashboard';
import { TicketList } from './ticket-list/ticket-list';
import { TicketDetail } from './ticket-detail/ticket-detail';
import { Summary } from './summary/summary';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    resolve: { profile: profileResolver },
    children: [
      { path: '', redirectTo: 'tickets', pathMatch: 'full' },
      { path: 'tickets', component: TicketList },
      {
        path: 'tickets/:id',
        component: TicketDetail,
        resolve: { ticket: ticketResolver }
      },
      { path: 'summary', component: Summary, canActivate: [adminGuard] }
    ]
  },
  { path: 'admin', component: Admin, canActivate: [adminGuard] },
  { path: 'access-denied', component: AccessDenied },
  { path: '**', redirectTo: '' }
];