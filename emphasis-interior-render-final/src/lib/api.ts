import { STUDIO } from "./constants";
import type {
  AuthUser,
  ConsultationRecord,
  Lead,
  LeadStatus,
  Project,
  ServiceItem,
} from "./types";

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string> | undefined),
  };
  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${STUDIO.apiUrl}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.detail) {
        message = Array.isArray(data.detail)
          ? data.detail.map((d: { msg?: string }) => d.msg).join(", ")
          : String(data.detail);
      }
    } catch {
      // ignore json error
    }
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export const api = {
  // Public
  getProjects: (category?: string, featured?: boolean) => {
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (featured !== undefined) params.set("featured", String(featured));
    const qs = params.toString();
    return request<{ projects: Project[]; configured: boolean }>(
      `/api/projects${qs ? `?${qs}` : ""}`
    );
  },

  getProjectDetail: (slug: string, token?: string | null) =>
    request<{ project: Project; unlocked: boolean }>(
      `/api/projects/${encodeURIComponent(slug)}`,
      {},
      token
    ),

  getServices: () =>
    request<{ services: ServiceItem[]; configured: boolean }>("/api/services"),

  // Auth & Leads
  getMe: (token: string) =>
    request<{ user: AuthUser; lead: Lead | null }>("/api/auth/me", {}, token),

  syncGoogleLead: (
    token: string,
    payload: {
      phone?: string;
      locality?: string;
      property_type?: string;
      budget?: string;
      consent_given: boolean;
      utm_source?: string;
      utm_medium?: string;
      utm_campaign?: string;
      project_slug?: string;
      website?: string;
    }
  ) =>
    request<{ lead: Lead; merged: boolean }>(
      "/api/leads/google-sync",
      { method: "POST", body: JSON.stringify(payload) },
      token
    ),

  capturePublicLead: (payload: {
    name: string;
    phone: string;
    email?: string;
    locality?: string;
    property_type?: string;
    budget?: string;
    message?: string;
    consent_given: boolean;
    source?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    project_slug?: string;
    website?: string;
  }) =>
    request<{ lead_id: string; merged: boolean; message: string }>(
      "/api/leads/capture",
      { method: "POST", body: JSON.stringify(payload) }
    ),

  withdrawConsent: (token: string, reason?: string) =>
    request<{ ok: boolean; message: string }>(
      "/api/leads/withdraw-consent",
      { method: "POST", body: JSON.stringify({ reason }) },
      token
    ),

  requestDataDeletion: (token: string, reason?: string) =>
    request<{ ok: boolean; message: string }>(
      "/api/leads/delete-request",
      { method: "POST", body: JSON.stringify({ reason }) },
      token
    ),

  // Consultations (auth required)
  getMyConsultations: (token: string) =>
    request<{ consultations: ConsultationRecord[] }>(
      "/api/consultations/mine",
      {},
      token
    ),

  createConsultation: (
    token: string,
    payload: {
      project_type: string;
      property_size?: string;
      property_status?: string;
      locality: string;
      budget: string;
      preferred_date: string;
      preferred_slot?: string;
      contact_name: string;
      contact_email: string;
      contact_phone: string;
      notes?: string;
      consent_given: boolean;
      utm_source?: string;
      utm_medium?: string;
      utm_campaign?: string;
      website?: string;
    }
  ) =>
    request<{
      consultation: ConsultationRecord;
      reference_number: string;
      message: string;
    }>(
      "/api/consultations",
      { method: "POST", body: JSON.stringify(payload) },
      token
    ),

  // Admin
  adminStats: (token: string) =>
    request<{
      total_leads: number;
      by_status: Record<LeadStatus, number>;
      total_consultations: number;
      total_projects: number;
      admin_email: string;
    }>("/api/admin/stats", {}, token),

  adminLeads: (token: string, status?: string, search?: string) => {
    const params = new URLSearchParams();
    if (status && status !== "All") params.set("status", status);
    if (search) params.set("search", search);
    const qs = params.toString();
    return request<{ leads: Lead[] }>(
      `/api/admin/leads${qs ? `?${qs}` : ""}`,
      {},
      token
    );
  },

  adminUpdateLead: (
    token: string,
    leadId: string,
    payload: { status?: LeadStatus; notes?: string }
  ) =>
    request<{ lead: Lead }>(
      `/api/admin/leads/${leadId}`,
      { method: "PATCH", body: JSON.stringify(payload) },
      token
    ),

  adminExportLeadsCsv: async (token: string, status?: string) => {
    const qs = status && status !== "All" ? `?status=${encodeURIComponent(status)}` : "";
    const res = await fetch(`${STUDIO.apiUrl}/api/admin/leads/export${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to export CSV.");
    return res.blob();
  },

  adminProjects: (token: string) =>
    request<{ projects: Project[] }>("/api/admin/projects", {}, token),

  adminCreateProject: (token: string, payload: Partial<Project>) =>
    request<{ project: Project }>(
      "/api/admin/projects",
      { method: "POST", body: JSON.stringify(payload) },
      token
    ),

  adminUpdateProject: (token: string, id: string, payload: Partial<Project>) =>
    request<{ project: Project }>(
      `/api/admin/projects/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      token
    ),

  adminDeleteProject: (token: string, id: string) =>
    request<{ deleted: boolean }>(
      `/api/admin/projects/${id}`,
      { method: "DELETE" },
      token
    ),

  adminServices: (token: string) =>
    request<{ services: ServiceItem[] }>("/api/admin/services", {}, token),

  adminCreateService: (token: string, payload: Partial<ServiceItem>) =>
    request<{ service: ServiceItem }>(
      "/api/admin/services",
      { method: "POST", body: JSON.stringify(payload) },
      token
    ),

  adminUpdateService: (token: string, id: string, payload: Partial<ServiceItem>) =>
    request<{ service: ServiceItem }>(
      `/api/admin/services/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      token
    ),

  adminDeleteService: (token: string, id: string) =>
    request<{ deleted: boolean }>(
      `/api/admin/services/${id}`,
      { method: "DELETE" },
      token
    ),

  adminUploadImage: (token: string, file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return request<{ url: string; path: string }>(
      "/api/admin/upload",
      { method: "POST", body: fd },
      token
    );
  },
};
