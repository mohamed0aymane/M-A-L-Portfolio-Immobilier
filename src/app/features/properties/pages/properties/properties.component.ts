
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { PROPERTIES } from '../../../../core/data/properties.data';
import { Property, PropertyCategory } from '../../../../core/models/property.model';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe],
  templateUrl: './properties.component.html',
  styleUrl: './properties.component.scss'
})
export class PropertiesComponent {
  properties = PROPERTIES;

  selectedCategory = 'ALL';
  searchTerm = '';

  categories = [
    { label: 'Tous les biens', value: 'ALL' },
    { label: 'Villas', value: 'VILLA' },
    { label: 'Appartements', value: 'APARTMENT' },
    { label: 'Maisons', value: 'HOUSE' },
    { label: 'Terrains', value: 'LAND' },
    { label: 'Commerces', value: 'COMMERCIAL' }
  ];

  get filteredProperties(): Property[] {
    return this.properties.filter(property => {
      const matchesCategory =
        this.selectedCategory === 'ALL' ||
        property.category === this.selectedCategory;

      const search = this.searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        property.title.toLowerCase().includes(search) ||
        property.city.toLowerCase().includes(search) ||
        property.location.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      AVAILABLE: 'Disponible',
      SOLD: 'Vendu',
      RENTED: 'Loué'
    };

    return labels[status] ?? status;
  }
}
