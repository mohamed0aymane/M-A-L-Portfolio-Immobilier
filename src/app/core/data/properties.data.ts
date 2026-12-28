
import { Property } from '../models/property.model';

export const PROPERTIES: Property[] = [
  {
    id: 1,
    title: 'Villa Contemporaine',
    location: 'Quartier Hamria, Meknès',
    city: 'Meknès',
    price: 2500000,
    area: 320,
    bedrooms: 4,
    bathrooms: 3,
    category: 'VILLA',
    status: 'AVAILABLE',
    description:
      'Une villa contemporaine offrant des espaces généreux, une architecture élégante et un cadre de vie exceptionnel. Chaque détail a été pensé pour allier confort, modernité et fonctionnalité.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      'Architecture contemporaine',
      '4 chambres',
      '3 salles de bain',
      'Grand séjour',
      'Cuisine équipée',
      'Terrasse'
    ]
  },
  {
    id: 2,
    title: 'Appartement de Prestige',
    location: 'Centre-ville, Fès',
    city: 'Fès',
    price: 1200000,
    area: 145,
    bedrooms: 3,
    bathrooms: 2,
    category: 'APARTMENT',
    status: 'AVAILABLE',
    description:
      'Un appartement élégant bénéficiant de volumes agréables et de prestations modernes. Une adresse idéale pour une résidence principale ou un investissement immobilier.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      '3 chambres',
      '2 salles de bain',
      'Séjour lumineux',
      'Cuisine moderne',
      'Ascenseur'
    ]
  },
  {
    id: 3,
    title: 'Résidence Moderne',
    location: 'Agdal, Rabat',
    city: 'Rabat',
    price: 1800000,
    area: 200,
    bedrooms: 3,
    bathrooms: 2,
    category: 'HOUSE',
    status: 'SOLD',
    description:
      'Une propriété moderne conçue pour offrir un équilibre entre confort, fonctionnalité et qualité architecturale.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      '3 chambres',
      '2 salles de bain',
      'Architecture moderne',
      'Espaces lumineux'
    ]
  },

  {
    id: 4,
    title: 'Villa de Luxe avec Piscine',
    location: 'Route d’Ifrane, Meknès',
    city: 'Meknès',
    price: 3500000,
    area: 450,
    bedrooms: 5,
    bathrooms: 4,
    category: 'VILLA',
    status: 'AVAILABLE',
    description: 'Magnifique villa de luxe offrant une architecture raffinée, un jardin paysager et une piscine privée. Des espaces généreux avec des finitions haut de gamme pour un confort de vie exceptionnel.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200'
    ],
    features: [
      'Piscine privée',
      '5 chambres',
      '4 salles de bain',
      'Jardin paysager',
      'Garage 2 voitures',
      'Cuisine équipée',
      'Terrasse panoramique',
      'Climatisation centrale'
    ]
  },
  {
    id: 5,
    title: 'Appartement Moderne avec Terrasse',
    location: 'Agdal, Rabat',
    city: 'Rabat',
    price: 1650000,
    area: 135,
    bedrooms: 3,
    bathrooms: 2,
    category: 'APARTMENT',
    status: 'AVAILABLE',
    description: 'Appartement moderne situé dans une résidence sécurisée. Il dispose d’un grand séjour lumineux, de chambres confortables et d’une terrasse offrant une belle vue.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      '3 chambres',
      '2 salles de bain',
      'Terrasse privée',
      'Résidence sécurisée',
      'Ascenseur',
      'Parking sous-sol',
      'Cuisine équipée'
    ]
  },
  {
    id: 6,
    title: 'Maison Traditionnelle Rénovée',
    location: 'Médina, Fès',
    city: 'Fès',
    price: 950000,
    area: 180,
    bedrooms: 4,
    bathrooms: 3,
    category: 'HOUSE',
    status: 'AVAILABLE',
    description: 'Charmante maison traditionnelle entièrement rénovée, alliant le charme de l’architecture marocaine et le confort moderne. Idéale pour une résidence familiale ou un projet de maison d’hôtes.',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      '4 chambres',
      '3 salles de bain',
      'Architecture marocaine',
      'Patio traditionnel',
      'Terrasse',
      'Salon marocain',
      'Cuisine rénovée'
    ]
  },
  {
    id: 7,
    title: 'Villa Familiale avec Jardin',
    location: 'Route de Casablanca, Marrakech',
    city: 'Marrakech',
    price: 2800000,
    area: 350,
    bedrooms: 4,
    bathrooms: 3,
    category: 'VILLA',
    status: 'AVAILABLE',
    description: 'Villa familiale située dans un quartier résidentiel calme. Elle offre un environnement idéal avec un jardin spacieux, des espaces de réception élégants et des chambres confortables.',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200'
    ],
    features: [
      '4 chambres',
      '3 salles de bain',
      'Grand jardin',
      'Garage',
      'Cuisine moderne',
      'Double salon',
      'Terrasse'
    ]
  },
  {
    id: 8,
    title: 'Appartement Haut Standing',
    location: 'Hay Riad, Rabat',
    city: 'Rabat',
    price: 2200000,
    area: 175,
    bedrooms: 3,
    bathrooms: 2,
    category: 'APARTMENT',
    status: 'AVAILABLE',
    description: 'Appartement haut standing avec des prestations premium, une décoration contemporaine et une excellente luminosité naturelle. Situé dans une résidence de standing.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'
    ],
    features: [
      '3 chambres',
      '2 salles de bain',
      'Finitions premium',
      'Résidence sécurisée',
      'Parking privé',
      'Ascenseur',
      'Balcon'
    ]
  },
  {
    id: 9,
    title: 'Maison Contemporaine',
    location: 'Targa, Marrakech',
    city: 'Marrakech',
    price: 1950000,
    area: 240,
    bedrooms: 4,
    bathrooms: 3,
    category: 'HOUSE',
    status: 'SOLD',
    description: 'Maison contemporaine avec une conception architecturale moderne, des espaces ouverts et une belle luminosité. Un bien idéal pour une famille recherchant tranquillité et confort.',
    image: 'https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      '4 chambres',
      '3 salles de bain',
      'Jardin',
      'Cuisine équipée',
      'Double salon',
      'Garage',
      'Balcon'
    ]
  },
  {
    id: 10,
    title: 'Villa Prestige avec Vue Panoramique',
    location: 'Californie, Casablanca',
    city: 'Casablanca',
    price: 5200000,
    area: 520,
    bedrooms: 6,
    bathrooms: 5,
    category: 'VILLA',
    status: 'AVAILABLE',
    description: 'Propriété d’exception située dans un quartier prestigieux. Cette villa dispose de vastes espaces de réception, de suites élégantes et d’un extérieur aménagé avec soin.',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200'
    ],
    features: [
      '6 chambres',
      '5 salles de bain',
      'Piscine',
      'Jardin paysager',
      'Garage 3 voitures',
      'Suite parentale',
      'Terrasse panoramique',
      'Domotique'
    ]
  },
  {
    id: 11,
    title: 'Appartement avec Vue sur Mer',
    location: 'Corniche, Tanger',
    city: 'Tanger',
    price: 1850000,
    area: 150,
    bedrooms: 3,
    bathrooms: 2,
    category: 'APARTMENT',
    status: 'AVAILABLE',
    description: 'Bel appartement avec vue sur mer, situé à proximité de la corniche et des commodités. Une opportunité intéressante pour une résidence principale ou secondaire.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200'
    ],
    features: [
      '3 chambres',
      '2 salles de bain',
      'Vue sur mer',
      'Balcon',
      'Ascenseur',
      'Parking',
      'Proche des commerces'
    ]
  },
  {
    id: 12,
    title: 'Maison Familiale avec Patio',
    location: 'Hamria, Meknès',
    city: 'Meknès',
    price: 1350000,
    area: 210,
    bedrooms: 4,
    bathrooms: 2,
    category: 'HOUSE',
    status: 'AVAILABLE',
    description: 'Maison spacieuse dans un emplacement recherché à Hamria. Elle propose une distribution fonctionnelle, un patio agréable et des espaces adaptés à la vie familiale.',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200'
    ],
    features: [
      '4 chambres',
      '2 salles de bain',
      'Patio',
      'Grand séjour',
      'Cuisine équipée',
      'Garage',
      'Proche des commodités'
    ]
  },
  {
    id: 13,
    title: 'Appartement Neuf et Lumineux',
    location: 'Centre-ville, Agadir',
    city: 'Agadir',
    price: 1100000,
    area: 110,
    bedrooms: 2,
    bathrooms: 2,
    category: 'APARTMENT',
    status: 'AVAILABLE',
    description: 'Appartement neuf aux lignes contemporaines, bénéficiant d’une belle luminosité et d’une distribution optimisée. Parfait pour un premier achat ou un investissement locatif.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200'
    ],
    features: [
      '2 chambres',
      '2 salles de bain',
      'Résidence récente',
      'Cuisine moderne',
      'Ascenseur',
      'Parking',
      'Balcon'
    ]
  },
  {
    id: 14,
    title: 'Villa Moderne avec Piscine',
    location: 'Route de Safi, Marrakech',
    city: 'Marrakech',
    price: 4200000,
    area: 400,
    bedrooms: 5,
    bathrooms: 4,
    category: 'VILLA',
    status: 'SOLD',
    description: 'Villa moderne au design élégant, bénéficiant d’une piscine privée, d’un jardin arboré et de grandes baies vitrées. Un cadre idéal pour profiter du climat de Marrakech.',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200'
    ],
    features: [
      '5 chambres',
      '4 salles de bain',
      'Piscine privée',
      'Jardin',
      'Garage',
      'Terrasse',
      'Baies vitrées'
    ]
  },
  {
    id: 15,
    title: 'Appartement de Luxe avec Suite Parentale',
    location: 'Bourgogne, Casablanca',
    city: 'Casablanca',
    price: 2450000,
    area: 190,
    bedrooms: 3,
    bathrooms: 3,
    category: 'APARTMENT',
    status: 'AVAILABLE',
    description: 'Appartement de prestige proposant une suite parentale, un séjour spacieux et des finitions soigneusement sélectionnées. Une adresse de choix dans un quartier recherché.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200'
    ],
    features: [
      '3 chambres',
      '3 salles de bain',
      'Suite parentale',
      'Grand séjour',
      'Cuisine premium',
      'Parking privé',
      'Résidence sécurisée'
    ]
  },

{
  id: 16,
  title: 'Terrain Constructible – Zone Résidentielle',
  location: 'Route d’Ifrane, Meknès',
  city: 'Meknès',
  price: 1800000,
  area: 600,
  bedrooms: 0,
  bathrooms: 0,
  category: 'LAND',
  status: 'AVAILABLE',
  description: 'Terrain constructible idéalement situé dans un secteur résidentiel recherché de Meknès. Une excellente opportunité pour la construction d’une villa individuelle ou un projet immobilier.',
  image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200',
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200'
  ],
  features: [
    'Superficie 600 m²',
    'Zone résidentielle',
    'Terrain constructible',
    'Accès routier',
    'Idéal pour villa',
    'Réseaux à proximité'
  ]
},
{
  id: 17,
  title: 'Terrain pour Projet Immobilier R+3',
  location: 'Hamria, Meknès',
  city: 'Meknès',
  price: 3200000,
  area: 450,
  bedrooms: 0,
  bathrooms: 0,
  category: 'LAND',
  status: 'AVAILABLE',
  description: 'Terrain urbain destiné à un projet immobilier résidentiel et commercial. Son emplacement stratégique permet d’envisager un immeuble avec commerces en rez-de-chaussée et appartements aux étages, sous réserve des règles d’urbanisme.',
  image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200'
  ],
  features: [
    'Superficie 450 m²',
    'Emplacement stratégique',
    'Projet résidentiel',
    'Potentiel commercial',
    'Zone urbaine',
    'Idéal pour promoteur'
  ]
},
{
  id: 18,
  title: 'Lot de Terrain pour Villa',
  location: 'Route de Fès, Marrakech',
  city: 'Marrakech',
  price: 950000,
  area: 300,
  bedrooms: 0,
  bathrooms: 0,
  category: 'LAND',
  status: 'AVAILABLE',
  description: 'Lot de terrain dans un environnement résidentiel calme, idéal pour la réalisation d’une villa contemporaine avec jardin et piscine.',
  image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200'
  ],
  features: [
    'Superficie 300 m²',
    'Lotissement résidentiel',
    'Idéal pour villa',
    'Environnement calme',
    'Accès aménagé',
    'Potentiel de valorisation'
  ]
},
{
  id: 19,
  title: 'Terrain Commercial sur Grand Boulevard',
  location: 'Centre-ville, Fès',
  city: 'Fès',
  price: 2700000,
  area: 500,
  bedrooms: 0,
  bathrooms: 0,
  category: 'LAND',
  status: 'AVAILABLE',
  description: 'Terrain bénéficiant d’une excellente visibilité sur un axe commercial. Adapté à différents projets professionnels, commerciaux ou immobiliers selon les autorisations d’urbanisme.',
  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200'
  ],
  features: [
    'Superficie 500 m²',
    'Zone commerciale',
    'Grande visibilité',
    'Accès principal',
    'Potentiel professionnel',
    'Emplacement stratégique'
  ]
},
{
  id: 20,
  title: 'Terrain Agricole avec Accès Routier',
  location: 'Périphérie, Meknès',
  city: 'Meknès',
  price: 750000,
  area: 10000,
  bedrooms: 0,
  bathrooms: 0,
  category: 'LAND',
  status: 'AVAILABLE',
  description: 'Grande parcelle de terrain située en périphérie de Meknès. Une opportunité pour un projet agricole ou un investissement foncier, sous réserve de la réglementation applicable.',
  image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200',
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200'
  ],
  features: [
    'Superficie 10 000 m²',
    'Terrain agricole',
    'Accès routier',
    'Grande superficie',
    'Potentiel agricole',
    'Environnement naturel'
  ]
},
{
  id: 21,
  title: 'Local Commercial Premium',
  location: 'Hamria, Meknès',
  city: 'Meknès',
  price: 1450000,
  area: 95,
  bedrooms: 0,
  bathrooms: 1,
  category: 'COMMERCIAL',
  status: 'AVAILABLE',
  description: 'Local commercial bénéficiant d’un emplacement stratégique dans un quartier dynamique. Sa configuration permet d’accueillir une boutique, une agence ou une activité de services.',
  image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200'
  ],
  features: [
    'Surface 95 m²',
    'Vitrine commerciale',
    'Emplacement stratégique',
    'Sanitaires',
    'Quartier dynamique',
    'Idéal pour boutique'
  ]
},
{
  id: 22,
  title: 'Plateau de Bureaux Moderne',
  location: 'Agdal, Rabat',
  city: 'Rabat',
  price: 2100000,
  area: 160,
  bedrooms: 0,
  bathrooms: 2,
  category: 'COMMERCIAL',
  status: 'AVAILABLE',
  description: 'Plateau professionnel moderne dans un immeuble d’affaires. Il offre une configuration flexible adaptée aux cabinets professionnels, sociétés de services ou agences.',
  image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200'
  ],
  features: [
    'Surface 160 m²',
    'Open space',
    '2 sanitaires',
    'Climatisation',
    'Ascenseur',
    'Parking',
    'Immeuble professionnel'
  ]
},
{
  id: 23,
  title: 'Magasin Commercial avec Mezzanine',
  location: 'Centre-ville, Casablanca',
  city: 'Casablanca',
  price: 1850000,
  area: 125,
  bedrooms: 0,
  bathrooms: 1,
  category: 'COMMERCIAL',
  status: 'AVAILABLE',
  description: 'Magasin commercial avec espace de vente au rez-de-chaussée et mezzanine fonctionnelle. Convient à une enseigne commerciale, un showroom ou une activité de distribution.',
 image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
gallery: [
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200'
],
  features: [
    'Surface totale 125 m²',
    'Mezzanine',
    'Vitrine commerciale',
    'Espace de stockage',
    'Sanitaires',
    'Centre-ville'
  ]
},
{
  id: 24,
  title: 'Local Commercial en Angle',
  location: 'Hay Riad, Rabat',
  city: 'Rabat',
  price: 2600000,
  area: 180,
  bedrooms: 0,
  bathrooms: 2,
  category: 'COMMERCIAL',
  status: 'AVAILABLE',
  description: 'Local commercial en angle offrant une double façade et une excellente visibilité. Adapté à une banque, une franchise, une clinique ou une enseigne commerciale.',
  image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1200',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200'
  ],
  features: [
    'Surface 180 m²',
    'Double façade',
    'Angle de rue',
    'Grande visibilité',
    '2 sanitaires',
    'Quartier premium',
    'Vitrine commerciale'
  ]
},
{
  id: 25,
  title: 'Immeuble Commercial et Professionnel',
  location: 'Centre-ville, Tanger',
  city: 'Tanger',
  price: 6500000,
  area: 650,
  bedrooms: 0,
  bathrooms: 6,
  category: 'COMMERCIAL',
  status: 'AVAILABLE',
  description: 'Immeuble à vocation commerciale et professionnelle situé dans un secteur central. Il représente une opportunité pour un investisseur souhaitant développer une activité commerciale ou louer plusieurs espaces professionnels.',
  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
  gallery: [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200'
  ],
  features: [
    'Surface 650 m²',
    'Plusieurs niveaux',
    '6 sanitaires',
    'Espaces professionnels',
    'Façade commerciale',
    'Emplacement central',
    'Potentiel locatif'
  ]
}


  
];
