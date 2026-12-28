
export type PropertyCategory =
  | 'VILLA'
  | 'APARTMENT'
  | 'HOUSE'
  | 'LAND'
  | 'COMMERCIAL';

export type PropertyStatus =
  | 'AVAILABLE'
  | 'SOLD'
  | 'RENTED';

export interface Property {
  id: number;
  title: string;
  location: string;
  city: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  category: PropertyCategory;
  status: PropertyStatus;
  description: string;
  image: string;
  gallery: string[];
  features: string[];
}
