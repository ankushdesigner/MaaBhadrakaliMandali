export type EventType = 
  | 'Mata Ka Jagran'
  | 'Mata Ki Chowki'
  | 'Bhajan Sandhya & Kirtan'
  | 'Sai Sandhya & Shiv Jagran';

export interface Musician {
  id: string;
  name: string;
  role: string;
  experience: string;
  instruments: string[];
  bio: string;
  specialty: string;
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  duration: string;
  timing: string;
  description: string;
  rituals: string[];
  idealFor: string;
  iconName: string;
  popular?: boolean;
}

export interface Amenity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  icon: string;
}

export interface GalleryMedia {
  id: string;
  type: 'video' | 'photo';
  category: 'all' | 'darbar' | 'performance' | 'jhanki' | 'aarti';
  title: string;
  subtitle: string;
  imageUrl?: string;
  videoUrl?: string;
  youtubeId?: string;
  aspectRatio?: string;
  location: string;
}

export interface UpcomingEvent {
  id: string;
  isoDate: string; // YYYY-MM-DD for calendar mapping
  dateStr: string;
  month: string;
  day: string;
  year: string;
  title: string;
  type: EventType;
  venue: string;
  city: string;
  timing: string;
  status: 'Open to Public' | 'Temple Mahotsav' | 'Private Gathering';
  directionsQuery: string;
  tithi?: string; // Auspicious Hindu tithi (e.g., Navratri, Purnima, Ekadashi)
}

export interface PackageTier {
  id: 'basic' | 'standard' | 'grand';
  name: string;
  subname: string;
  approxBudget: string;
  artistsCount: string;
  audioWattage: string;
  darbarSize: string;
  jhakisCount: string;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  designation: string;
  city: string;
  eventType: string;
  date: string;
  rating: number;
  quote: string;
  highlight: string;
}

export interface BookingState {
  eventType: EventType;
  eventDate: string;
  city: string;
  venueName: string;
  gatheringSize: string;
  packageTier: 'basic' | 'standard' | 'grand';
  customJhakis: string[];
  hostName: string;
  hostPhone: string;
  hostEmail: string;
  specialNotes: string;
}
