import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Angular Material modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

// PrimeNG Sidebar
import { SidebarModule } from 'primeng/sidebar';

// AOS animation library
import AOS from 'aos';

// CartService: shared cart state for whole app.
// CHECK THIS PATH: if your file is not in src/app/services/, fix this line.
// e.g. './cart.service' if it's directly in src/app/
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    SidebarModule,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'skincare-project';

  // Controls sidebar open/close. [(visible)]="sidebarVisible" in HTML binds to this.
  sidebarVisible: boolean = false;

  // Number shown on bag badge. Starts 0, updated by subscription below.
  cartCount = 0;

  // Dependency injection: Angular creates CartService and gives it to us.
  // "private" creates this.cartService automatically.
  // Same single instance Products page uses to add items, so counts stay in sync.
  constructor(private cartService: CartService) {}

  // ngOnInit: runs once when app first loads
  ngOnInit(): void {
    // Subscribe to cart changes.
    // cart$ is a BehaviorSubject stream in CartService:
    // - fires immediately with saved cart from localStorage (badge correct on refresh)
    // - fires again every add/remove/quantity change
    // We ignore the emitted value and just ask service for total count.
    this.cartService.cart$.subscribe(() => {
      this.cartCount = this.cartService.getCount();
    });

    // Initialize AOS scroll animations
    AOS.init({
      duration: 1000, // animation length in ms
      easing: 'ease-in-out',
      once: true, // animate only first time element scrolls into view
      mirror: false, // don't re-animate scrolling back up
    });
  }
}
