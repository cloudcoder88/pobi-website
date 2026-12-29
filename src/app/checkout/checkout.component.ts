import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService, CartItem } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;

  // Business WhatsApp, country code + number, no + sign, no spaces
  whatsappNumber = '2347067087820'; //will change this number to mine

  constructor(
    private cartService: CartService,
    private router: Router, // needed to redirect to login
  ) {}

  ngOnInit() {
    // Subscribe, don't just load once.
    // Any add/remove/quantity change updates this page automatically.
    this.cartService.cart$.subscribe((items) => {
      this.cartItems = items;
      this.total = this.cartService.getTotalPrice(); // price x quantity, handled in service
    });
  }

  // Quantity +/- buttons in HTML call these
  increase(item: CartItem) {
    this.cartService.updateQuantity(item.id, item.quantity + 1);
  }

  decrease(item: CartItem) {
    // Service removes item if quantity drops below 1
    this.cartService.updateQuantity(item.id, item.quantity - 1);
  }

  remove(item: CartItem) {
    this.cartService.removeFromCart(item.id);
  }

  //i deleted the clear cart

  // Login check: token exists in localStorage?
  // Real JWT comes from backend later, fake token works same way for now.
  private isLoggedIn(): boolean {
    return !!localStorage.getItem('token'); // !! converts string/null to true/false
  }

  // Send to login, remember where they came from.
  // After login we will read returnUrl and send them back here, cart intact.
  private goToLogin() {
    this.router.navigate(['/login'], {
      queryParams: { returnUrl: '/checkout' },
    });
  }

  // Main checkout: login gate first, payment/order creation next step
  checkout() {
    if (this.cartItems.length === 0) return;
    if (!this.isLoggedIn()) return this.goToLogin();

    // TODO next: POST order to backend (orders + order_items), then payment.
    // Placeholder so button isn't dead while we build that:
    alert('Logged in. Order creation is the next step we build.');
  }

  clearCart() {
    // confirm() = browser popup OK/Cancel. Stops accidental cart wipe.
    const sure = confirm('Clear your whole cart? This cannot be undone.');
    if (!sure) return; // user pressed Cancel, do nothing
    this.cartService.clearCart();
  }

  // WhatsApp checkout: same login gate, then open WhatsApp with order pre-filled.
  // Message building lives in CartService, already fixed double-encoding there.
  checkoutViaWhatsApp() {
    if (this.cartItems.length === 0) return;
    if (!this.isLoggedIn()) return this.goToLogin();

    const message = this.cartService.generateWhatsAppMessage();
    window.open(
      `https://wa.me/${this.whatsappNumber}?text=${message}`,
      '_blank',
    );
  }
}
