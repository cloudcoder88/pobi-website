import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.css'],
})
export class ReviewsComponent {
  reviews = [
    {
      name: 'Adaeze O.',
      location: 'Lagos',
      product: 'CeraVe Foaming Cleanser',
      rating: 5,
      text: 'My face stopped feeling tight after washing. That alone sold me. Delivery took two days.',
    },
    {
      name: 'Tunde A.',
      location: 'Abuja',
      product: 'Vitamin C Serum',
      rating: 4,
      text: 'Took about three weeks before I noticed anything, but my skin does look brighter now. Bottle is small though.',
    },
    {
      name: 'Blessing E.',
      location: 'Port Harcourt',
      product: 'Hydrating Face Cream',
      rating: 5,
      text: 'I asked on chat first because my skin reacts to everything. They told me to patch test. No reaction, and it actually moisturises.',
    },
    {
      name: 'Fatima S.',
      location: 'Kano',
      product: 'NIVEA Sun SPF 50',
      rating: 4,
      text: 'No white cast on me, which is rare. It is a bit shiny by afternoon, but I will buy it again.',
    },
    {
      name: 'Chiamaka N.',
      location: 'Enugu',
      product: 'Anua Toner Pads',
      rating: 5,
      text: 'Redness around my nose calmed down. I use it three times a week, not every day like the pack says.',
    },
    {
      name: 'Ibrahim M.',
      location: 'Ibadan',
      product: 'La Roche-Posay Cleanser',
      rating: 4,
      text: 'Gentle, no perfume smell. Price is high but a little goes a long way, mine has lasted two months.',
    },
  ];
}
