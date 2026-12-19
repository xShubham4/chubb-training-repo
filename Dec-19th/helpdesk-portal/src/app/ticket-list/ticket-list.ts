import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../auth';
import { TicketStore } from '../ticket-store';
import { UserStore } from '../user-store';

@Component({
  imports: [RouterLink],
  templateUrl: './ticket-list.html'
})
export class TicketList {

  private auth = inject(Auth);
  private store = inject(TicketStore);
  private userStore = inject(UserStore);

  priorityOptions = ['All', 'High', 'Medium', 'Low'];

  selectedPriority = signal('All');

  isAdmin = computed(() => this.auth.role() === 'admin');

  visibleTickets = computed(() => {

    const allTickets = this.store.tickets();

    if (!this.isAdmin()) {
      return allTickets.filter(ticket => ticket.owner === this.userStore.username());
    }

    if (this.selectedPriority() === 'All') {
      return allTickets;
    }

    return allTickets.filter(ticket => ticket.priority === this.selectedPriority());

  });

  onPriorityChange(event: Event) {
    this.selectedPriority.set((event.target as HTMLSelectElement).value);
  }

}