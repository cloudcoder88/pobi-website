import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// Shape of one cart line: product + how many
export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' }) // one shared instance for whole app
export class CartService {
  // BehaviorSubject: holds current cart AND broadcasts changes.
  // Navbar badge subscribes to this, updates instantly when cart changes.
  // Starts with whatever was saved in localStorage, so refresh doesn't empty cart.
  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  // Public read-only stream other components subscribe to.
  // $ suffix = convention meaning "this is an Observable"
  cart$ = this.cartSubject.asObservable();

  // Current cart value right now, without subscribing
  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  // Total number of items, for bag badge. Sums quantities, not just lines.
  getCount(): number {
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  addToCart(product: any) {
    const cart = [...this.getCart()]; // copy, don't mutate original directly
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity++; // already in cart: increase quantity, no duplicate line
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: Number(product.price), // DB may send price as string, force number
        image: product.image,
        quantity: 1,
      });
    }
    this.save(cart);
  }

  removeFromCart(id: number) {
    this.save(this.getCart().filter((item) => item.id !== id));
  }

  updateQuantity(id: number, quantity: number) {
    if (quantity < 1) return this.removeFromCart(id);
    const cart = this.getCart().map((item) =>
      item.id === id ? { ...item, quantity } : item,
    );
    this.save(cart);
  }

  clearCart() {
    this.save([]);
  }

  getTotalPrice(): number {
    return this.getCart().reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }

  // Build WhatsApp message. Use \n for new lines, encode ONCE at the end.
  // Old code mixed %0A + encodeURIComponent = double encoding bug.
  generateWhatsAppMessage(): string {
    const cart = this.getCart();
    if (cart.length === 0) return encodeURIComponent('My cart is empty.');

    let message = 'Hello POBI, I want to order:\n\n';
    cart.forEach((item, i) => {
      message += `${i + 1}. ${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}\n`;
    });
    message += `\nTotal: ₦${this.getTotalPrice().toLocaleString()}\n\nThank you!`;
    return encodeURIComponent(message);
  }

  // Private helpers: save to state + localStorage together, always
  private save(cart: CartItem[]) {
    localStorage.setItem('pobi_cart', JSON.stringify(cart));
    this.cartSubject.next(cart); // notify navbar badge + cart page
  }

  private loadFromStorage(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem('pobi_cart') || '[]');
    } catch {
      return []; // corrupted storage shouldn't crash app
    }
  }
}
