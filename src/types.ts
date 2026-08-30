export type RoleCategory = 
  | 'Lead Actor / Actress'
  | 'Supporting Character'
  | 'Story & Screenplay Writer'
  | 'Music Composer & Vocalist'
  | 'Director of Photography (Cinematographer)'
  | 'Art & Set Designer'
  | 'Costume & Kashmiri Wardrobe Stylist'
  | 'Sound Designer & Foley Artist';

export type CrewDepartment =
  | 'Camera & Lighting (High-Altitude Rigging)'
  | 'Sound Engineering (Sub-Zero Recording)'
  | 'Drone & Aerial Cinematography'
  | 'Line Production & Kashmiri Logistics'
  | 'Assistant Direction (AD Team)'
  | 'Costume, Hair & Winter Makeup'
  | 'Mountain Safety & High-Altitude Medic'
  | 'Post-Production, DIT & Editing';

export type SubmissionStatus = 'New' | 'Under Review' | 'Shortlisted' | 'Selected' | 'Archived';

export interface NominationEntry {
  id: string;
  type: 'nomination';
  fullName: string;
  email: string;
  phone: string;
  age: number;
  city: string;
  roleCategory: RoleCategory;
  portfolioUrl: string;
  previousWork: string;
  whyFullOfLife: string;
  auditionLink?: string;
  scriptAttachmentUrl?: string;
  availableForGulmarg: boolean;
  preferredDates: string;
  emergencyContact: string;
  status: SubmissionStatus;
  submittedAt: string;
  reviewerNotes?: string;
  isStarred?: boolean;
}

export interface ProductionCrewEntry {
  id: string;
  type: 'crew';
  fullName: string;
  email: string;
  phone: string;
  city: string;
  department: CrewDepartment;
  yearsOfExperience: number;
  highAltitudeExperience: string;
  equipmentOwnedOrHandled: string;
  portfolioUrl: string;
  previousCredits: string;
  motivationForGulmarg: string;
  availableForFullTrip: boolean;
  emergencyContact: string;
  status: SubmissionStatus;
  submittedAt: string;
  reviewerNotes?: string;
  isStarred?: boolean;
}

export type AnySubmission = NominationEntry | ProductionCrewEntry;

export interface KashmirLocation {
  name: string;
  altitude: string;
  temperature: string;
  description: string;
  sceneHighlight: string;
  image: string;
}

export interface FilmDetails {
  title: string;
  tagline: string;
  studioName: string;
  locationTrip: string;
  director: string;
  producer: string;
  nominationDeadline: string;
  targetTripDates: string;
  logline: string;
  synopsis: string;
  adminEmail: string;
}
