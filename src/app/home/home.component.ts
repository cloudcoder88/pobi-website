import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import Typed from 'typed.js';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('typedElement') typedElement!: ElementRef;
  products: any[] = [];
  start = 0; // carousel position

  constructor(private http: HttpClient) {}

  ngOnInit() {
    //i changed the port number from 5000 to 5050 to match the backend
    this.http.get<any[]>('http://localhost:5050/api/products').subscribe({
      next: (data) =>
        (this.products = data.map((p) => ({
          ...p,
          name: p.name || p.product,
          price: Number(p.price),
          image: p.image || p.imageUrl || 'assets/placeholder.png',
        }))),
      error: (err) => console.error('Failed to load products', err),
    });
  }

  ngAfterViewInit(): void {
    new Typed(this.typedElement.nativeElement, {
      strings: [
        'Glow with Confidence',
        'Nourish Your Skin',
        'Be Your Radiant Self',
      ],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1600,
      loop: true,
    });
  }

  get trendy() {
    return this.products.slice(this.start, this.start + 3);
  }
  next() {
    if (this.start + 3 < this.products.length) this.start++;
  }
  prev() {
    if (this.start > 0) this.start--;
  }
}
