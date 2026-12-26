import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RatingModule } from 'primeng/rating';
import { PaginatorModule } from 'primeng/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../services/cart.service';
import { ProductDialogComponent } from '../product-dialog/product-dialog.component';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RatingModule,
    PaginatorModule,
    MatCardModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  // Empty at first - filled from backend MySQL
  products: any[] = [];

  first: number = 0;
  rows: number = 6;

  constructor(
    public CartService: CartService,
    private dialog: MatDialog,
    private router: Router,
    private http: HttpClient,
  ) {
    this.setRowsBasedOnScreen();
  }

  // When page loads, fetch products from Node backend
  ngOnInit() {
    this.http.get<any[]>('http://localhost:5000/api/products').subscribe({
      next: (data) => {
        this.products = data.map((p) => ({
          ...p,
          name: p.name || p.product,
          price: Number(p.price), // "15000.00" -> 15000
          image: p.image || p.imageUrl || 'assets/placeholder.png',
          rating: p.rating ? Number(p.rating) : 4, // DB has no rating yet
        }));
      },
      error: (err) => console.error('Failed to load products', err),
    });
  }

  /** Adjust how many products show per page */
  @HostListener('window:resize', [])
  onResize() {
    this.setRowsBasedOnScreen();
  }

  setRowsBasedOnScreen() {
    if (window.innerWidth >= 992) {
      this.rows = 8; // desktop → 4×2 grid
    } else {
      this.rows = 6; // mobile/tablet → 2×3 grid
    }
  }

  /** Add selected product to cart */
  addToCart(product: any) {
    this.CartService.addToCart(product);
    alert(`${product.name} has been added to your cart!`);
  }

  /** Paginator logic */
  onPageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }

  /** check out logic */
  goToCheckout(event: Event) {
    event.stopPropagation(); // prevent accidental product clicks
    this.router.navigate(['/checkout']); // correct route to checkout page
  }

  /** Open modal with product details */
  openDialog(product: any) {
    this.dialog.open(ProductDialogComponent, {
      width: '400px',
      data: product,
    });
  }
}
