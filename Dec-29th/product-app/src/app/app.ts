import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <span class="brand">Amazon</span>
      <a routerLink="/" routerLinkActive="active"
         [routerLinkActiveOptions]="{ exact: true }">Products</a>
      <a routerLink="/products/add" routerLinkActive="active">Add Product</a>
    </nav>
    <router-outlet />
  `,
  styles: `
    nav {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 24px;
      background: #131921;
      font-family: Arial, sans-serif;
    }

    .brand {
      margin-right: auto;
      color: #ff9900;
      font-size: 22px;
      font-weight: bold;
    }

    a {
      padding: 8px 16px;
      border-radius: 20px;
      color: white;
      text-decoration: none;
    }

    a:hover {
      background: #37475a;
    }

    .active,
    .active:hover {
      background: #ffd814;
      color: #0f1111;
    }
  `
})
export class App {}