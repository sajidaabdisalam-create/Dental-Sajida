export type Language = 'kg' | 'ru' | 'en';

export interface LocalizedText {
  kg: string;
  ru: string;
  en: string;
}

export type ServiceCategory =
  | 'diagnostics'
  | 'hygiene'
  | 'therapy'
  | 'implantology'
  | 'orthodontics'
  | 'pediatric'
  | 'aesthetics';

export type GalleryCategory = 'interior' | 'doctors' | 'equipment' | 'before_after';

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type ReviewStatus = 'pending' | 'approved' | 'hidden';

export interface ClinicInfo {
  id: string;
  name: string;
  tagline: LocalizedText;
  heroSubtitle: LocalizedText;
  aboutText: LocalizedText;
  mission: LocalizedText;
  values: LocalizedText;
  address: LocalizedText;
  workingHours: LocalizedText;
  phone: string;
  whatsapp: string;
  email: string;
  instagramUrl?: string;
  facebookUrl?: string;
  telegramUrl?: string;
  lat: number;
  lng: number;
  yearsExperience: number;
  patientsServed: number;
  specialistsCount: number;
  satisfactionRate: number;
  updatedAt?: unknown;
}

export interface DentalService {
  id: string;
  order: number;
  category: ServiceCategory;
  iconKey: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  priceKgs: number;
  pricePrefix: boolean;
  durationMinutes: number;
  warranty: LocalizedText;
  isFeatured: boolean;
  updatedAt?: unknown;
}

export interface Doctor {
  id: string;
  order: number;
  fullName: string;
  specialty: LocalizedText;
  experienceYears: number;
  bio: LocalizedText;
  education: LocalizedText;
  photoUrl: string;
  updatedAt?: unknown;
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  serviceId: string;
  serviceTitle: string;
  appointmentDate: string;
  appointmentTime: string;
  notes: string;
  language: Language;
  status: AppointmentStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PatientReview {
  id: string;
  patientName: string;
  treatmentLabel: LocalizedText;
  rating: number;
  comment: LocalizedText;
  status: ReviewStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GalleryItem {
  id: string;
  order: number;
  category: GalleryCategory;
  title: LocalizedText;
  caption: LocalizedText;
  imageUrl: string;
  patientConsent: boolean;
  createdAt?: unknown;
}
