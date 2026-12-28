
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { PROPERTIES } from '../../../../core/data/properties.data';
import { Property } from '../../../../core/models/property.model';

@Component({
  selector: 'app-property-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe],
  templateUrl: './property-details.component.html',
  styleUrl: './property-details.component.scss'
})
export class PropertyDetailsComponent implements OnInit {

  property?: Property;
  selectedImage = '';

  private readonly whatsappPhone = '212600000000';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      this.property = PROPERTIES.find(item => item.id === id);

      if (this.property) {
        this.selectedImage =
          this.property.gallery?.[0] || this.property.image;
      } else {
        this.selectedImage = '';
      }
    });
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  get whatsappLink(): string {
    const title = this.property?.title ?? 'une propriété';

    const message = encodeURIComponent(
      `Bonjour, je suis intéressé par le bien : ${title}. Je souhaiterais obtenir plus d'informations.`
    );

    return `https://wa.me/${this.whatsappPhone}?text=${message}`;
  }
}
