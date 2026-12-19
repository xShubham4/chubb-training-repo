import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Auth } from '../auth';
import { Ticket, TicketStore } from '../ticket-store';

@Component({
  imports: [RouterLink],
  templateUrl: './ticket-detail.html'
})
export class TicketDetail {

  private auth = inject(Auth);
  private store = inject(TicketStore);
  private route = inject(ActivatedRoute);

  private ticketId = (this.route.snapshot.data['ticket'] as Ticket).id;

  isAdmin = computed(() => this.auth.role() === 'admin');

  ticket = computed(() => this.store.findTicket(this.ticketId));

  resolveTicket() {
    this.store.resolveTicket(this.ticketId);
  }

}