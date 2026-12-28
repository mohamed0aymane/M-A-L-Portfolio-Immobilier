
import type { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
  // =====================================================
  // 01 - MAL RESIDENCE
  // =====================================================
  {
    id: 1,
    slug: 'mal-residence',
    name: 'MAL Residence',
    tagline: 'Modern Living, Exceptional Comfort',

    location: 'Hamria, Meknes',
    city: 'Meknes',
    country: 'Morocco',

    category: 'Residential',
    status: 'In Progress',

    year: '2027',
    deliveryDate: 'December 2027',

    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f'
    ],

    description:
      'A contemporary residential development designed to offer a comfortable lifestyle in one of Meknes most attractive areas.',

    overview:
      'MAL Residence is a residential project combining contemporary architecture, functional spaces and modern living standards. The development is designed to provide comfortable apartments adapted to different household needs.',

    totalArea: '580 m²',
    builtArea: '580 m²',
    landArea: '145 m²',

    units: '12 Apartments',
    floors: 'R+3',
    parking: 'To be confirmed',

    architecture: 'Contemporary Architecture',
    targetAudience: 'Families, professionals and property investors',

    specifications: [
      { label: 'Project Type', value: 'Residential' },
      { label: 'Land Area', value: '145 m²' },
      { label: 'Built Area', value: 'Approximately 580 m²' },
      { label: 'Building Structure', value: 'R+3' },
      { label: 'Total Apartments', value: '12' },
      { label: 'Delivery', value: 'December 2027' }
    ],

    features: [
      {
        icon: 'building-2',
        title: 'Modern Architecture',
        description: 'A contemporary architectural design.'
      },
      {
        icon: 'maximize',
        title: 'Functional Spaces',
        description: 'Well-organized spaces designed for everyday comfort.'
      },
      {
        icon: 'sun',
        title: 'Natural Lighting',
        description: 'Living spaces designed to benefit from natural light.'
      },
      {
        icon: 'map-pin',
        title: 'Strategic Location',
        description: 'Located in the Hamria district of Meknes.'
      }
    ],

    unitTypes: [
      {
        type: 'Two-Bedroom Apartment',
        quantity: 6,
        area: 'To be confirmed',
        description: 'Apartments designed for couples and small families.'
      },
      {
        type: 'Three-Bedroom Apartment',
        quantity: 6,
        area: 'To be confirmed',
        description: 'Larger apartments suitable for families.'
      }
    ],

    highlights: [
      'Contemporary residential development',
      '12 planned apartments',
      'Two-bedroom and three-bedroom layouts',
      'Located in Hamria, Meknes',
      'Designed for modern urban living'
    ],

    milestones: [
      {
        year: '2026',
        title: 'Project Planning',
        description: 'Initial project planning and preparation.',
        status: 'COMPLETED'
      },
      {
        year: '2027',
        title: 'Construction',
        description: 'Main construction phase.',
        status: 'IN_PROGRESS'
      },
      {
        year: '2027',
        title: 'Project Delivery',
        description: 'Expected project delivery.',
        status: 'UPCOMING'
      }
    ],

    investmentAdvantages: [
      'Residential property investment opportunity',
      'Multiple apartment configurations',
      'Location in an established urban district',
      'Potential long-term rental opportunities'
    ],

    brochureLabel: 'MAL Residence - Project Brochure',

    locationDetails: {
      address: 'Hamria, Meknes, Morocco',
      district: 'Hamria',
      city: 'Meknes',
      country: 'Morocco',
      nearbyPlaces: []
    },

    architectureDetails: {
      style: 'Contemporary',
      concept: 'A modern residential environment focused on comfort and functionality.',
      facade: 'Contemporary facade design',
      orientation: 'To be confirmed',
      naturalLighting: 'Designed to maximize natural light',
      ventilation: 'Natural ventilation, subject to apartment layout'
    },

    constructionDetails: {
      structure: 'To be confirmed',
      foundation: 'To be confirmed',
      exteriorWalls: 'To be confirmed',
      insulation: 'To be confirmed',
      windows: 'To be confirmed',
      flooring: 'To be confirmed',
      finishing: 'Modern finishing, specifications to be confirmed'
    },

    amenities: [
      {
        name: 'Modern Living Spaces',
        description: 'Functional apartment layouts.',
        icon: 'house',
        category: 'INTERIOR'
      },
      {
        name: 'Natural Lighting',
        description: 'Living areas designed to benefit from daylight.',
        icon: 'sun',
        category: 'COMFORT'
      }
    ],

    interiorSpaces: [
      {
        name: 'Living Room',
        area: 'To be confirmed',
        description: 'A comfortable space for everyday living.'
      },
      {
        name: 'Bedrooms',
        area: 'To be confirmed',
        description: 'Private spaces designed for relaxation.'
      },
      {
        name: 'Kitchen',
        area: 'To be confirmed',
        description: 'A functional kitchen area.'
      },
      {
        name: 'Bathroom',
        area: 'To be confirmed',
        description: 'A practical and comfortable bathroom.'
      }
    ],

    environment: {
      description: 'Residential development located in the Hamria district of Meknes.',
      accessibility: [],
      nearbyFacilities: [],
      neighborhoodHighlights: []
    },

    commercial: {
      availability: 'NOT_OPEN',
      currency: 'MAD',
      priceUnit: 'per apartment',
      paymentOptions: [],
      reservationInfo: 'Contact our team for availability and reservation details.'
    },

    documents: [
      {
        title: 'Project Brochure',
        type: 'BROCHURE',
        description: 'General presentation of MAL Residence.'
      },
      {
        title: 'Apartment Floor Plans',
        type: 'FLOOR_PLAN',
        description: 'Apartment layouts and floor plans.'
      },
      {
        title: 'Technical Specifications',
        type: 'TECHNICAL',
        description: 'Detailed technical project information.'
      }
    ],

    faqs: [
      {
        question: 'Where is MAL Residence located?',
        answer: 'MAL Residence is located in Hamria, Meknes, Morocco.'
      },
      {
        question: 'What types of apartments are planned?',
        answer: 'The project includes two-bedroom and three-bedroom apartment configurations.'
      },
      {
        question: 'When is the expected delivery date?',
        answer: 'The indicative delivery date is December 2027.'
      }
    ],

    team: [
      {
        role: 'Project Management',
        description: 'Overall project coordination and management.'
      },
      {
        role: 'Architecture',
        description: 'Architectural planning and design.'
      },
      {
        role: 'Construction',
        description: 'Construction coordination and execution.'
      }
    ],

    metrics: [
      { label: 'Land Area', value: '145 m²', icon: 'land-plot' },
      { label: 'Apartments', value: '12', icon: 'building-2' },
      { label: 'Floors', value: 'R+3', icon: 'layers' },
      { label: 'Project Year', value: '2027', icon: 'calendar' }
    ],

    seo: {
      title: 'MAL Residence | Residential Project in Meknes',
      description: 'Discover MAL Residence, a contemporary residential development in Hamria, Meknes.',
      keywords: [
        'MAL Residence',
        'Real Estate Meknes',
        'Apartments Meknes',
        'Residential Project Morocco'
      ]
    }
  },

  // =====================================================
  // 02 - MAL BUSINESS CENTER
  // =====================================================
  {
    id: 2,
    slug: 'mal-business-center',
    name: 'MAL Business Center',
    tagline: 'A New Destination for Business',

    location: 'Maarif, Casablanca',
    city: 'Casablanca',
    country: 'Morocco',

    category: 'Commercial',
    status: 'Upcoming',

    year: '2028',
    deliveryDate: 'June 2028',

    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2',
      'https://images.unsplash.com/photo-1497366216548-37526070297c'
    ],

    description:
      'A modern commercial development designed for businesses, retail activities and professional services.',

    overview:
      'MAL Business Center is an upcoming commercial development in Maarif, Casablanca. It aims to provide adaptable commercial spaces for retailers, entrepreneurs and professional service providers.',

    totalArea: '750 m²',
    builtArea: '750 m²',
    landArea: '250 m²',

    units: '8 Commercial Spaces',
    floors: 'R+2',
    parking: 'To be confirmed',

    architecture: 'Modern Commercial Architecture',
    targetAudience: 'Retailers, entrepreneurs and professionals',

    specifications: [
      { label: 'Project Type', value: 'Commercial' },
      { label: 'Land Area', value: '250 m²' },
      { label: 'Built Area', value: 'Approximately 750 m²' },
      { label: 'Building Structure', value: 'R+2' },
      { label: 'Commercial Spaces', value: '8' },
      { label: 'Expected Delivery', value: 'June 2028' }
    ],

    features: [
      {
        icon: 'building',
        title: 'Commercial Spaces',
        description: 'Spaces designed for different business activities.'
      },
      {
        icon: 'briefcase-business',
        title: 'Professional Environment',
        description: 'A dedicated environment for business activities.'
      },
      {
        icon: 'map-pin',
        title: 'Urban Location',
        description: 'Located in the Maarif district of Casablanca.'
      },
      {
        icon: 'layout-grid',
        title: 'Flexible Layouts',
        description: 'Different types of commercial spaces.'
      }
    ],

    unitTypes: [
      {
        type: 'Retail Space',
        quantity: 5,
        area: 'To be confirmed',
        description: 'Commercial spaces intended for retail activities.'
      },
      {
        type: 'Professional Space',
        quantity: 3,
        area: 'To be confirmed',
        description: 'Spaces intended for offices and professional services.'
      }
    ],

    highlights: [
      'Upcoming commercial development',
      '8 planned commercial spaces',
      'Retail and professional units',
      'Located in Maarif, Casablanca',
      'Designed for business activities'
    ],

    milestones: [
      {
        year: '2027',
        title: 'Planning and Preparation',
        description: 'Project preparation and planning.',
        status: 'UPCOMING'
      },
      {
        year: '2028',
        title: 'Construction',
        description: 'Main construction phase.',
        status: 'UPCOMING'
      },
      {
        year: '2028',
        title: 'Project Delivery',
        description: 'Expected delivery of the commercial development.',
        status: 'UPCOMING'
      }
    ],

    investmentAdvantages: [
      'Commercial real estate opportunity',
      'Multiple commercial unit configurations',
      'Potential for business rental income',
      'Location in Casablanca'
    ],

    brochureLabel: 'MAL Business Center - Project Brochure',

    locationDetails: {
      address: 'Maarif, Casablanca, Morocco',
      district: 'Maarif',
      city: 'Casablanca',
      country: 'Morocco',
      nearbyPlaces: []
    },

    architectureDetails: {
      style: 'Modern Commercial',
      concept: 'A commercial environment designed to accommodate retail and professional activities.',
      facade: 'Modern commercial facade',
      orientation: 'To be confirmed',
      naturalLighting: 'To be confirmed',
      ventilation: 'To be confirmed'
    },

    constructionDetails: {
      structure: 'To be confirmed',
      foundation: 'To be confirmed',
      exteriorWalls: 'To be confirmed',
      insulation: 'To be confirmed',
      windows: 'To be confirmed',
      flooring: 'To be confirmed',
      finishing: 'Commercial finishing, specifications to be confirmed'
    },

    amenities: [
      {
        name: 'Flexible Commercial Spaces',
        description: 'Spaces intended for different commercial activities.',
        icon: 'store',
        category: 'INTERIOR'
      },
      {
        name: 'Professional Environment',
        description: 'A dedicated environment for professional activities.',
        icon: 'briefcase-business',
        category: 'COMFORT'
      }
    ],

    interiorSpaces: [
      {
        name: 'Retail Spaces',
        area: 'To be confirmed',
        description: 'Commercial spaces for shops and retail businesses.'
      },
      {
        name: 'Professional Offices',
        area: 'To be confirmed',
        description: 'Spaces intended for offices and professional services.'
      },
      {
        name: 'Common Areas',
        area: 'To be confirmed',
        description: 'Shared circulation and access areas.'
      }
    ],

    environment: {
      description: 'Commercial development planned in the Maarif district of Casablanca.',
      accessibility: [],
      nearbyFacilities: [],
      neighborhoodHighlights: []
    },

    commercial: {
      availability: 'NOT_OPEN',
      currency: 'MAD',
      priceUnit: 'per commercial unit',
      paymentOptions: [],
      reservationInfo: 'Contact our team for commercial unit availability and reservation details.'
    },

    documents: [
      {
        title: 'Project Brochure',
        type: 'BROCHURE',
        description: 'General presentation of MAL Business Center.'
      },
      {
        title: 'Commercial Floor Plans',
        type: 'FLOOR_PLAN',
        description: 'Planned commercial space layouts.'
      },
      {
        title: 'Technical Specifications',
        type: 'TECHNICAL',
        description: 'Technical information about the development.'
      }
    ],

    faqs: [
      {
        question: 'Where is MAL Business Center located?',
        answer: 'The project is planned in Maarif, Casablanca, Morocco.'
      },
      {
        question: 'What types of spaces are available?',
        answer: 'The development is planned to include retail spaces and professional spaces.'
      },
      {
        question: 'When is the expected delivery?',
        answer: 'The indicative delivery date is June 2028.'
      }
    ],

    team: [
      {
        role: 'Project Management',
        description: 'Overall project coordination.'
      },
      {
        role: 'Architecture',
        description: 'Commercial architecture and space planning.'
      },
      {
        role: 'Construction',
        description: 'Construction planning and execution.'
      }
    ],

    metrics: [
      { label: 'Land Area', value: '250 m²', icon: 'land-plot' },
      { label: 'Commercial Units', value: '8', icon: 'store' },
      { label: 'Floors', value: 'R+2', icon: 'layers' },
      { label: 'Project Year', value: '2028', icon: 'calendar' }
    ],

    seo: {
      title: 'MAL Business Center | Commercial Real Estate Casablanca',
      description: 'Discover MAL Business Center, an upcoming commercial real estate project in Maarif, Casablanca.',
      keywords: [
        'MAL Business Center',
        'Commercial Real Estate Casablanca',
        'Commercial Spaces Morocco',
        'Business Center Casablanca'
      ]
    }
  },

  // =====================================================
  // 03 - MAL URBAN LIVING
  // =====================================================
  {
    id: 3,
    slug: 'mal-urban-living',
    name: 'MAL Urban Living',
    tagline: 'Contemporary Spaces for Modern Families',

    location: 'Route de Sefrou, Fes',
    city: 'Fes',
    country: 'Morocco',

    category: 'Residential',
    status: 'Completed',

    year: '2026',
    deliveryDate: 'Completed in 2026',

    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f'
    ],

    description:
      'A residential development offering practical apartment layouts and contemporary urban living.',

    overview:
      'MAL Urban Living is a residential development designed around practical spaces and modern comfort. Its apartment configurations are intended to meet the needs of different households.',

    totalArea: '375 m²',
    builtArea: '375 m²',
    landArea: '125 m²',

    units: '6 Apartments',
    floors: 'R+2',
    parking: 'To be confirmed',

    architecture: 'Contemporary Urban Architecture',
    targetAudience: 'Families, first-time buyers and property investors',

    specifications: [
      { label: 'Project Type', value: 'Residential' },
      { label: 'Land Area', value: '125 m²' },
      { label: 'Built Area', value: 'Approximately 375 m²' },
      { label: 'Building Structure', value: 'R+2' },
      { label: 'Total Apartments', value: '6' },
      { label: 'Project Status', value: 'Completed' }
    ],

    features: [
      {
        icon: 'building-2',
        title: 'Urban Design',
        description: 'A contemporary approach to residential architecture.'
      },
      {
        icon: 'house',
        title: 'Practical Apartments',
        description: 'Layouts designed for everyday residential needs.'
      },
      {
        icon: 'sun',
        title: 'Comfortable Spaces',
        description: 'Living areas designed for comfort and natural light.'
      },
      {
        icon: 'map-pin',
        title: 'Fes Location',
        description: 'Located along Route de Sefrou in Fes.'
      }
    ],

    unitTypes: [
      {
        type: 'Two-Bedroom Apartment',
        quantity: 4,
        area: 'To be confirmed',
        description: 'Practical apartment layouts for couples and small families.'
      },
      {
        type: 'Three-Bedroom Apartment',
        quantity: 2,
        area: 'To be confirmed',
        description: 'Larger apartments suitable for families.'
      }
    ],

    highlights: [
      'Completed residential development',
      '6 planned apartments',
      'Two-bedroom and three-bedroom layouts',
      'Located in Fes',
      'Contemporary residential design'
    ],

    milestones: [
      {
        year: '2025',
        title: 'Project Preparation',
        description: 'Initial project preparation.',
        status: 'COMPLETED'
      },
      {
        year: '2025',
        title: 'Construction',
        description: 'Construction and development phase.',
        status: 'COMPLETED'
      },
      {
        year: '2026',
        title: 'Project Completion',
        description: 'Project completion.',
        status: 'COMPLETED'
      }
    ],

    investmentAdvantages: [
      'Completed residential development',
      'Different apartment configurations',
      'Residential property in Fes',
      'Potential long-term rental opportunities'
    ],

    brochureLabel: 'MAL Urban Living - Project Brochure',

    locationDetails: {
      address: 'Route de Sefrou, Fes, Morocco',
      district: 'Route de Sefrou',
      city: 'Fes',
      country: 'Morocco',
      nearbyPlaces: []
    },

    architectureDetails: {
      style: 'Contemporary Urban',
      concept: 'A practical residential development focused on modern urban living.',
      facade: 'Contemporary facade design',
      orientation: 'To be confirmed',
      naturalLighting: 'To be confirmed',
      ventilation: 'To be confirmed'
    },

    constructionDetails: {
      structure: 'To be confirmed',
      foundation: 'To be confirmed',
      exteriorWalls: 'To be confirmed',
      insulation: 'To be confirmed',
      windows: 'To be confirmed',
      flooring: 'To be confirmed',
      finishing: 'Specifications to be confirmed'
    },

    amenities: [
      {
        name: 'Functional Apartments',
        description: 'Residential layouts designed for everyday use.',
        icon: 'house',
        category: 'INTERIOR'
      },
      {
        name: 'Comfortable Living',
        description: 'Spaces designed for practical and comfortable living.',
        icon: 'sofa',
        category: 'COMFORT'
      }
    ],

    interiorSpaces: [
      {
        name: 'Living Room',
        area: 'To be confirmed',
        description: 'A shared space for everyday activities.'
      },
      {
        name: 'Bedrooms',
        area: 'To be confirmed',
        description: 'Private spaces for residents.'
      },
      {
        name: 'Kitchen',
        area: 'To be confirmed',
        description: 'A practical kitchen area.'
      },
      {
        name: 'Bathroom',
        area: 'To be confirmed',
        description: 'A functional bathroom space.'
      }
    ],

    environment: {
      description: 'Residential development located along Route de Sefrou in Fes.',
      accessibility: [],
      nearbyFacilities: [],
      neighborhoodHighlights: []
    },

    commercial: {
      availability: 'AVAILABLE',
      currency: 'MAD',
      priceUnit: 'per apartment',
      paymentOptions: [],
      reservationInfo: 'Contact our team to confirm current availability.'
    },

    documents: [
      {
        title: 'Project Brochure',
        type: 'BROCHURE',
        description: 'General presentation of MAL Urban Living.'
      },
      {
        title: 'Apartment Floor Plans',
        type: 'FLOOR_PLAN',
        description: 'Apartment layouts and floor plans.'
      },
      {
        title: 'Technical Specifications',
        type: 'TECHNICAL',
        description: 'Technical information about the project.'
      }
    ],

    faqs: [
      {
        question: 'Where is MAL Urban Living located?',
        answer: 'The project is located on Route de Sefrou in Fes, Morocco.'
      },
      {
        question: 'How many apartments does the project include?',
        answer: 'The project data indicates six apartments.'
      },
      {
        question: 'Is the project completed?',
        answer: 'The project is listed as completed in 2026.'
      }
    ],

    team: [
      {
        role: 'Project Management',
        description: 'Project coordination and supervision.'
      },
      {
        role: 'Architecture',
        description: 'Residential design and planning.'
      },
      {
        role: 'Construction',
        description: 'Construction and delivery.'
      }
    ],

    metrics: [
      { label: 'Land Area', value: '125 m²', icon: 'land-plot' },
      { label: 'Apartments', value: '6', icon: 'building-2' },
      { label: 'Floors', value: 'R+2', icon: 'layers' },
      { label: 'Project Year', value: '2026', icon: 'calendar' }
    ],

    seo: {
      title: 'MAL Urban Living | Residential Project in Fes',
      description: 'Explore MAL Urban Living, a contemporary residential development in Fes, Morocco.',
      keywords: [
        'MAL Urban Living',
        'Real Estate Fes',
        'Apartments Fes',
        'Residential Development Morocco'
      ]
    }
  }
];
