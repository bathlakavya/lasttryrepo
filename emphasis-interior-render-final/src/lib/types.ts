export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Modular Kitchen"
  | "Bedroom"
  | "Office";

export type LeadStatus = "New" | "Contacted" | "Site Visit" | "Won" | "Lost";

export interface ProjectImage {
  id: string;
  image_url: string;
  alt_text: string;
  caption?: string | null;
  sort_order: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  area_sqft?: string | null;
  year?: string | null;
  short_description: string;
  design_concept?: string | null;
  materials?: string[];
  finishes?: string[];
  details?: Record<string, string>;
  cover_image_url?: string | null;
  featured: boolean;
  is_published?: boolean;
  sort_order?: number;
  gated?: boolean;
  images?: ProjectImage[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  display_number: string;
  title: string;
  short_description: string;
  full_description: string;
  deliverables: string[];
  image_url?: string | null;
  is_active?: boolean;
  sort_order?: number;
}

export interface AuthUser {
  id: string;
  email: string | null;
  full_name: string | null;
  is_admin: boolean;
}

export interface Lead {
  id: string;
  auth_user_id?: string | null;
  name: string;
  email?: string | null;
  phone?: string | null;
  locality?: string | null;
  property_type?: string | null;
  budget?: string | null;
  status: LeadStatus;
  source?: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  projects_viewed?: string[];
  notes?: string | null;
  consent_given: boolean;
  consent_at?: string | null;
  consent_withdrawn_at?: string | null;
  deletion_requested_at?: string | null;
  last_signed_in_at?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface ConsultationRecord {
  id: string;
  reference_number: string;
  project_type: string;
  property_size?: string | null;
  property_status?: string | null;
  locality: string;
  budget: string;
  preferred_date: string;
  preferred_slot?: string | null;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  notes?: string | null;
  status: string;
  created_at: string;
}
