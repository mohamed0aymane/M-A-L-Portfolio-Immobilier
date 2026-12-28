
export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Mixed';

export type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Upcoming';

export type ProjectMilestoneStatus =
  | 'COMPLETED'
  | 'IN_PROGRESS'
  | 'UPCOMING';

export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectSpecification {
  label: string;
  value: string;
}

export interface ProjectMilestone {
  year: string;
  title: string;
  description: string;
  status: ProjectMilestoneStatus;
}

export interface ProjectUnit {
  type: string;
  quantity: number;
  area: string;
  description: string;
}

export interface ProjectLocation {
  address: string;
  district: string;
  city: string;
  country: string;
  latitude?: number;
  longitude?: number;
  nearbyPlaces: {
    name: string;
    distance: string;
    category: string;
  }[];
}

export interface ProjectArchitecture {
  style: string;
  concept: string;
  facade: string;
  orientation: string;
  naturalLighting: string;
  ventilation: string;
}

export interface ProjectConstruction {
  structure: string;
  foundation: string;
  exteriorWalls: string;
  insulation: string;
  windows: string;
  flooring: string;
  finishing: string;
}

export interface ProjectAmenity {
  name: string;
  description: string;
  icon: string;
  category:
    | 'INTERIOR'
    | 'EXTERIOR'
    | 'SECURITY'
    | 'COMFORT';
}

export interface ProjectRoom {
  name: string;
  area: string;
  description: string;
}

export interface ProjectEnvironment {
  description: string;
  accessibility: string[];
  nearbyFacilities: string[];
  neighborhoodHighlights: string[];
}

export interface ProjectCommercial {
  availability:
    | 'AVAILABLE'
    | 'RESERVED'
    | 'SOLD'
    | 'NOT_OPEN';
  startingPrice?: number;
  currency: string;
  priceUnit: string;
  paymentOptions: string[];
  reservationInfo: string;
}

export interface ProjectDocument {
  title: string;
  type:
    | 'BROCHURE'
    | 'FLOOR_PLAN'
    | 'TECHNICAL'
    | 'OTHER';
  description: string;
  url?: string;
}

export interface ProjectFaq {
  question: string;
  answer: string;
}

export interface ProjectTeam {
  role: string;
  description: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  icon: string;
}

export interface ProjectSeo {
  title: string;
  description: string;
  keywords: string[];
}

export interface Project {
  id: number;
  slug: string;
  name: string;
  tagline: string;

  location: string;
  city: string;
  country: string;

  category: ProjectCategory;
  status: ProjectStatus;

  year: string;
  deliveryDate: string;

  image: string;
  gallery: string[];

  description: string;
  overview: string;

  totalArea: string;
  builtArea: string;
  landArea: string;

  units: string;
  floors: string;
  parking: string;

  architecture: string;
  targetAudience: string;

  specifications: ProjectSpecification[];
  features: ProjectFeature[];
  unitTypes: ProjectUnit[];
  highlights: string[];
  milestones: ProjectMilestone[];
  investmentAdvantages: string[];

  brochureLabel: string;

  // Detailed information
  locationDetails: ProjectLocation;
  architectureDetails: ProjectArchitecture;
  constructionDetails: ProjectConstruction;
  amenities: ProjectAmenity[];
  interiorSpaces: ProjectRoom[];
  environment: ProjectEnvironment;
  commercial: ProjectCommercial;
  documents: ProjectDocument[];
  faqs: ProjectFaq[];
  team: ProjectTeam[];
  metrics: ProjectMetric[];
  seo: ProjectSeo;
}
