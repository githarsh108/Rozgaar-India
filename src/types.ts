export interface Job {
  id: string;
  title: string;
  company: string;
  city: 'Delhi' | 'Mumbai' | 'Bangalore';
  area: string;
  category: 'Delivery' | 'Construction' | 'Security' | 'Housekeeping' | 'Cooking' | 'Logistics';
  pay: string;
  payNum: number; // numeric value for salary range filtering
  payType: 'daily' | 'monthly' | 'visit';
  timing: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  postedAt: string; // user-friendly label (e.g., "Posted 2 hours ago")
  postedTimestamp: number; // unix epoch for sorting
  isActiveNow?: boolean;
  isImmediate?: boolean;
  openings: number;
  workDays: string;
  employerRating: number;
  employerReviews: number;
  whatsappNumber: string;
  imageUrl?: string;
}

export type CategoryType = 'Delivery' | 'Construction' | 'Security' | 'Housekeeping' | 'Cooking' | 'Logistics';

export interface FilterOptions {
  city: 'Delhi' | 'Mumbai' | 'Bangalore' | 'All';
  category: CategoryType | 'All';
  salaryRange: 'All' | 'low' | 'mid' | 'high'; // low: <10k, mid: 10k-25k, high: >25k
  searchQuery: string;
}

export type ViewType = 'home' | 'listings' | 'detail' | 'post-job';

export type Language = 'en' | 'hi';
