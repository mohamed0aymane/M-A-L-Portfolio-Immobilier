
import { Component, Input } from '@angular/core';

export interface PropertyCardData {
  id: number;
  title: string;
  location: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  image: string;
  status: 'AVAILABLE' | 'SOLD' | 'RENTED';
}

@Component({
  selector: 'mal-property-card',
  standalone: true,
  templateUrl: './property-card.component.html',
  styleUrl: './property-card.component.scss'
})
export class PropertyCardComponent {
  @Input({ required: true }) property!: PropertyCardData;

  get formattedPrice(): string {
    return new Intl.NumberFormat('fr-MA').format(this.property.price);
  }
}
