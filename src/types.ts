export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarUrl?: string;
  tag: 'Fur Parent' | 'Animal Rescuer' | 'Welfare Advocate' | 'Pet Enthusiast' | 'Veterinarian';
}

export interface StatItem {
  id: string;
  title: string;
  description: string;
  statValue?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface BenefitGroup {
  id: string;
  target: string;
  description: string;
  bulletPoints: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PartnershipInput {
  name: string;
  email: string;
  role: string;
  organization?: string;
  message?: string;
}

export interface RescueAlert {
  id: string;
  status: 'Urgent' | 'Coordinating' | 'Rescued';
  petType: 'Dog' | 'Cat' | 'Puppis' | 'Other';
  location: string;
  timeAgo: string;
  description: string;
  coordinates: { x: number; y: number }; // Percentage coordinate for the custom SVG map
}

export interface AnalysisResponse {
  success: boolean;
  breed: string;
  ageEstimate: string;
  confidence: number;
  temperament: string[];
  careInstructions: string;
  funFact: string;
  primaryClass?: 'Aspin' | 'Puspin' | 'Dog' | 'Cat' | 'Unknown';
}
