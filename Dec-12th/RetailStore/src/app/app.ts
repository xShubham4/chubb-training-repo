import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from './cart-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.html'
})
export class App {

  router = inject(Router);

  cartService = inject(CartService);

  searchText = '';

  onSearch() {
    this.router.navigate(['/products'], {
      queryParams: { search: this.searchText }
    });
  }

}