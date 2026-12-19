import { Component, computed, inject } from '@angular/core';
import { TicketStore } from '../ticket-store';

@Component({
  templateUrl: './summary.html'
})
export class Summary {

  private store = inject(TicketStore);

  totalCount = computed(() => this.store.tickets().length);

  openCount = computed(() =>
    this.store.tickets().filter(ticket => ticket.status === 'Open').length
  );

  resolvedCount = computed(() =>
    this.store.tickets().filter(ticket => ticket.status === 'Resolved').length
  );

}