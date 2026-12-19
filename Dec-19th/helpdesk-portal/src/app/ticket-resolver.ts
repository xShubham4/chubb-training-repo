import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map, timer } from 'rxjs';
import { Auth } from './auth';
import { Ticket, TicketStore } from './ticket-store';
import { UserStore } from './user-store';

export const ticketResolver: ResolveFn<Ticket | RedirectCommand> = (route) => {

  const auth = inject(Auth);
  const store = inject(TicketStore);
  const userStore = inject(UserStore);
  const router = inject(Router);

  const ticketId = Number(route.paramMap.get('id'));

  // timer(3000) simulates a slow load: navigation waits 3 seconds
  return timer(3000).pipe(

    map(() => {

      const ticket = store.findTicket(ticketId);

      if (!ticket) {
        return new RedirectCommand(router.parseUrl('/dashboard/tickets'));
      }

      const isAdmin = auth.role() === 'admin';

      if (!isAdmin && ticket.owner !== userStore.username()) {
        return new RedirectCommand(router.parseUrl('/access-denied'));
      }

      return ticket;

    })

  );

};