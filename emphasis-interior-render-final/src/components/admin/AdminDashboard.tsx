"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Download,
  Lock,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useAuth } from "@/components/lead/AuthProvider";
import { api } from "@/lib/api";
import type {
  Lead,
  LeadStatus,
  Project,
  ProjectCategory,
  ServiceItem,
} from "@/lib/types";
import { buildTelUrl, buildWhatsAppUrl, formatDate } from "@/lib/utils";

const STATUSES: LeadStatus[] = ["New", "Contacted", "Site Visit", "Won", "Lost"];
const CATEGORIES: ProjectCategory[] = [
  "Residential",
  "Commercial",
  "Modular Kitchen",
  "Bedroom",
  "Office",
];

export function AdminDashboard() {
  const { user, accessToken, loading, openAuthModal, signOut } = useAuth();
  const [tab, setTab] = useState<"leads" | "projects" | "services">("leads");
  const [stats, setStats] = useState<{
    total_leads: number;
    by_status: Record<LeadStatus, number>;
    total_consultations: number;
    total_projects: number;
  } | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<LeadStatus>("New");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  // Quick Project Form
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    slug: "",
    title: "",
    category: "Residential" as ProjectCategory,
    location: "Patna, Bihar",
    area_sqft: "",
    year: "",
    short_description: "",
    design_concept: "",
    cover_image_url: "/images/living-hero.jpg",
    materials: "",
    finishes: "",
    featured: true,
    is_published: true,
  });

  // Quick Service Form
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    slug: "",
    display_number: "05",
    title: "",
    short_description: "",
    full_description: "",
    deliverables: "",
    image_url: "/images/living-hero.jpg",
    is_active: true,
  });

  const loadAll = useCallback(async () => {
    if (!accessToken || !user?.is_admin) return;
    setError("");
    try {
      const [s, l, p, srv] = await Promise.all([
        api.adminStats(accessToken),
        api.adminLeads(accessToken, statusFilter, search),
        api.adminProjects(accessToken),
        api.adminServices(accessToken),
      ]);
      setStats(s);
      setLeads(l.leads);
      setProjects(p.projects);
      setServices(srv.services);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load admin data.");
    }
  }, [accessToken, user?.is_admin, statusFilter, search]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const openLead = (lead: Lead) => {
    setSelectedLead(lead);
    setNoteDraft(lead.notes || "");
    setStatusDraft(lead.status);
  };

  const saveLead = async () => {
    if (!accessToken || !selectedLead) return;
    setFeedback("");
    try {
      const res = await api.adminUpdateLead(accessToken, selectedLead.id, {
        status: statusDraft,
        notes: noteDraft,
      });
      setSelectedLead(res.lead);
      setFeedback("Lead updated.");
      loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const exportCsv = async () => {
    if (!accessToken) return;
    try {
      const blob = await api.adminExportLeadsCsv(accessToken, statusFilter);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "emphasis-interior-leads.csv";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "CSV export failed.");
    }
  };

  const handleImageUpload = async (file: File, target: "project" | "service") => {
    if (!accessToken) return;
    setFeedback("Uploading image...");
    try {
      const res = await api.adminUploadImage(accessToken, file);
      if (target === "project") {
        setProjectForm((p) => ({ ...p, cover_image_url: res.url }));
      } else {
        setServiceForm((s) => ({ ...s, image_url: res.url }));
      }
      setFeedback("Image uploaded to Supabase Storage.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    }
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) return;
    setError("");
    const payload = {
      slug: projectForm.slug,
      title: projectForm.title,
      category: projectForm.category,
      location: projectForm.location,
      area_sqft: projectForm.area_sqft || null,
      year: projectForm.year || null,
      short_description: projectForm.short_description,
      design_concept: projectForm.design_concept,
      cover_image_url: projectForm.cover_image_url || null,
      materials: projectForm.materials.split(",").map((x) => x.trim()).filter(Boolean),
      finishes: projectForm.finishes.split(",").map((x) => x.trim()).filter(Boolean),
      featured: projectForm.featured,
      is_published: projectForm.is_published,
    };
    try {
      if (editingProjectId) {
        await api.adminUpdateProject(accessToken, editingProjectId, payload);
        setFeedback("Project updated.");
      } else {
        await api.adminCreateProject(accessToken, payload);
        setFeedback("Project created.");
      }
      setEditingProjectId(null);
      setProjectForm({
        slug: "",
        title: "",
        category: "Residential",
        location: "Patna, Bihar",
        area_sqft: "",
        year: "",
        short_description: "",
        design_concept: "",
        cover_image_url: "/images/living-hero.jpg",
        materials: "",
        finishes: "",
        featured: true,
        is_published: true,
      });
      loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save project.");
    }
  };

  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) return;
    setError("");
    const payload = {
      slug: serviceForm.slug,
      display_number: serviceForm.display_number,
      title: serviceForm.title,
      short_description: serviceForm.short_description,
      full_description: serviceForm.full_description,
      deliverables: serviceForm.deliverables.split(",").map((x) => x.trim()).filter(Boolean),
      image_url: serviceForm.image_url || null,
      is_active: serviceForm.is_active,
    };
    try {
      if (editingServiceId) {
        await api.adminUpdateService(accessToken, editingServiceId, payload);
        setFeedback("Service updated.");
      } else {
        await api.adminCreateService(accessToken, payload);
        setFeedback("Service created.");
      }
      setEditingServiceId(null);
      setServiceForm({
        slug: "",
        display_number: "05",
        title: "",
        short_description: "",
        full_description: "",
        deliverables: "",
        image_url: "/images/living-hero.jpg",
        is_active: true,
      });
      loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save service.");
    }
  };

  if (loading) {
    return (
      <div className="py-36 text-center text-xs uppercase tracking-[0.26em] text-ivory-dim">
        Verifying admin session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-6 py-36 text-center">
        <Lock className="h-8 w-8 text-gold mx-auto mb-5" />
        <h1 className="font-serif text-4xl font-light text-ivory">Owner Admin Portal</h1>
        <p className="mt-3 text-sm text-ivory-muted">
          Sign in with an approved Emphasis Interior admin Google account. Access is enforced
          strictly on the FastAPI server and Postgres RLS.
        </p>
        <button
          type="button"
          onClick={() => openAuthModal("Sign in with an approved admin Google email.")}
          className="mt-8 bg-gold px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  if (!user.is_admin) {
    return (
      <div className="mx-auto max-w-xl px-6 py-36 text-center">
        <Lock className="h-8 w-8 text-red-400 mx-auto mb-5" />
        <h1 className="font-serif text-4xl font-light text-ivory">Access Denied</h1>
        <p className="mt-3 text-sm text-ivory-muted">
          Your account ({user.email}) is not listed in the approved admins table.
          Contact the studio owner to request access.
        </p>
        <button
          type="button"
          onClick={signOut}
          className="mt-8 border border-line px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ivory hover:border-gold"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-28 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-7 mb-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
            Private Owner Dashboard
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
            Studio CRM &amp; CMS
          </h1>
          <p className="mt-1 text-xs text-ivory-dim">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-3">
          {(["leads", "projects", "services"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors ${
                tab === t
                  ? "border-gold bg-gold text-charcoal-deep"
                  : "border-line text-ivory-muted hover:text-ivory"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="mb-5 border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">{error}</p>}
      {feedback && <p className="mb-5 border border-gold/40 bg-gold/10 p-3 text-xs text-gold-light">{feedback}</p>}

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-10">
          <div className="border border-line-gold bg-charcoal-soft p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Total Leads</p>
            <p className="font-serif text-3xl text-ivory mt-1">{stats.total_leads}</p>
          </div>
          {STATUSES.map((s) => (
            <div key={s} className="border border-line bg-charcoal-soft p-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">{s}</p>
              <p className="font-serif text-3xl text-ivory mt-1">{stats.by_status[s] || 0}</p>
            </div>
          ))}
        </div>
      )}

      {/* ---------------- LEADS TAB ---------------- */}
      {tab === "leads" && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-3 justify-between">
            <div className="flex flex-wrap gap-3 flex-1">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="h-4 w-4 text-ivory-dim absolute left-3 top-3.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, phone, email, locality..."
                  className="w-full border border-line bg-charcoal-soft pl-10 pr-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-line bg-charcoal-soft px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center justify-center gap-2 border border-gold px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-charcoal-deep transition-colors"
            >
              <Download className="h-4 w-4" /> Export CSV
            </button>
          </div>

          <div className="overflow-x-auto border border-line bg-charcoal-soft">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-[10px] uppercase tracking-[0.2em] text-ivory-dim">
                <tr>
                  <th className="px-4 py-3.5">Lead</th>
                  <th className="px-4 py-3.5">Locality</th>
                  <th className="px-4 py-3.5">Budget</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Source</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-charcoal transition-colors">
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => openLead(l)}
                        className="text-left hover:text-gold"
                      >
                        <p className="font-medium text-ivory">{l.name}</p>
                        <p className="text-xs text-ivory-dim">{l.phone || l.email}</p>
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-ivory-muted">{l.locality || "—"}</td>
                    <td className="px-4 py-3.5 text-ivory-muted">{l.budget || "—"}</td>
                    <td className="px-4 py-3.5">
                      <span className="border border-line-gold px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-gold-light">
                        {l.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ivory-dim">{l.utm_source || l.source}</td>
                    <td className="px-4 py-3.5 text-xs text-ivory-dim">{formatDate(l.created_at)}</td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        {l.phone && (
                          <>
                            <a
                              href={buildTelUrl(l.phone)}
                              title="Call lead"
                              className="border border-line p-2 text-ivory-muted hover:border-gold hover:text-gold"
                            >
                              <Phone className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={buildWhatsAppUrl(l.phone, `Hello ${l.name}, this is Emphasis Interior Patna regarding your enquiry.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp lead"
                              className="border border-line p-2 text-ivory-muted hover:border-gold hover:text-gold"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-ivory-dim">
                      No leads found yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------------- PROJECTS CMS TAB ---------------- */}
      {tab === "projects" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={saveProject} className="lg:col-span-5 border border-line bg-charcoal-soft p-6 space-y-4 h-fit">
            <h2 className="font-serif text-2xl text-ivory flex items-center gap-2">
              <Plus className="h-4 w-4 text-gold" />
              {editingProjectId ? "Edit Project" : "Add Project"}
            </h2>
            <input required placeholder="Title *" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <input required placeholder="Slug (e.g. boring-road-villa) *" value={projectForm.slug} onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <div className="grid grid-cols-2 gap-3">
              <select value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as ProjectCategory })} className="border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input placeholder="Location" value={projectForm.location} onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })} className="border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Area (e.g. 2200 sq ft)" value={projectForm.area_sqft} onChange={(e) => setProjectForm({ ...projectForm, area_sqft: e.target.value })} className="border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
              <input placeholder="Year" value={projectForm.year} onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })} className="border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            </div>
            <textarea required rows={2} placeholder="Short description *" value={projectForm.short_description} onChange={(e) => setProjectForm({ ...projectForm, short_description: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <textarea required rows={3} placeholder="Design concept *" value={projectForm.design_concept} onChange={(e) => setProjectForm({ ...projectForm, design_concept: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <input placeholder="Materials (comma separated)" value={projectForm.materials} onChange={(e) => setProjectForm({ ...projectForm, materials: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <input placeholder="Finishes (comma separated)" value={projectForm.finishes} onChange={(e) => setProjectForm({ ...projectForm, finishes: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <div className="flex gap-2">
              <input placeholder="Cover image URL" value={projectForm.cover_image_url} onChange={(e) => setProjectForm({ ...projectForm, cover_image_url: e.target.value })} className="flex-1 border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
              <label className="cursor-pointer border border-line px-3 py-2.5 text-xs text-gold flex items-center gap-1.5">
                <Upload className="h-3.5 w-3.5" />
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0], "project")} />
              </label>
            </div>
            <div className="flex gap-5 text-xs text-ivory-muted">
              <label className="flex items-center gap-2"><input type="checkbox" checked={projectForm.featured} onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })} /> Featured</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={projectForm.is_published} onChange={(e) => setProjectForm({ ...projectForm, is_published: e.target.checked })} /> Published</label>
            </div>
            <button type="submit" className="w-full bg-gold py-3 text-[11px] uppercase tracking-[0.2em] text-charcoal-deep hover:bg-gold-light">
              {editingProjectId ? "Update Project" : "Create Project"}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {projects.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-4 border border-line bg-charcoal-soft p-4">
                <div className="flex items-center gap-4 min-w-0">
                  <img src={p.cover_image_url || "/images/living-hero.jpg"} alt={p.title} className="h-16 w-24 object-cover border border-line shrink-0" />
                  <div className="min-w-0">
                    <p className="font-serif text-xl text-ivory truncate">{p.title}</p>
                    <p className="text-xs text-ivory-dim">{p.category} • {p.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjectId(p.id);
                      setProjectForm({
                        slug: p.slug,
                        title: p.title,
                        category: p.category,
                        location: p.location,
                        area_sqft: p.area_sqft || "",
                        year: p.year || "",
                        short_description: p.short_description,
                        design_concept: p.design_concept || "",
                        cover_image_url: p.cover_image_url || "",
                        materials: (p.materials || []).join(", "),
                        finishes: (p.finishes || []).join(", "),
                        featured: p.featured,
                        is_published: p.is_published !== false,
                      });
                    }}
                    className="border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-gold hover:border-gold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!accessToken) return;
                      await api.adminDeleteProject(accessToken, p.id);
                      loadAll();
                    }}
                    className="border border-line p-2 text-red-400 hover:border-red-400"
                    aria-label={`Delete ${p.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- SERVICES CMS TAB ---------------- */}
      {tab === "services" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={saveService} className="lg:col-span-5 border border-line bg-charcoal-soft p-6 space-y-4 h-fit">
            <h2 className="font-serif text-2xl text-ivory flex items-center gap-2">
              <Plus className="h-4 w-4 text-gold" />
              {editingServiceId ? "Edit Service" : "Add Service"}
            </h2>
            <div className="grid grid-cols-3 gap-3">
              <input placeholder="No." value={serviceForm.display_number} onChange={(e) => setServiceForm({ ...serviceForm, display_number: e.target.value })} className="border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
              <input required placeholder="Title *" value={serviceForm.title} onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })} className="col-span-2 border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            </div>
            <input required placeholder="Slug *" value={serviceForm.slug} onChange={(e) => setServiceForm({ ...serviceForm, slug: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <textarea required rows={2} placeholder="Short description *" value={serviceForm.short_description} onChange={(e) => setServiceForm({ ...serviceForm, short_description: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <textarea required rows={3} placeholder="Full description *" value={serviceForm.full_description} onChange={(e) => setServiceForm({ ...serviceForm, full_description: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <input placeholder="Deliverables (comma separated)" value={serviceForm.deliverables} onChange={(e) => setServiceForm({ ...serviceForm, deliverables: e.target.value })} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
            <button type="submit" className="w-full bg-gold py-3 text-[11px] uppercase tracking-[0.2em] text-charcoal-deep hover:bg-gold-light">
              {editingServiceId ? "Update Service" : "Create Service"}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {services.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-4 border border-line bg-charcoal-soft p-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{s.display_number}</p>
                  <p className="font-serif text-2xl text-ivory">{s.title}</p>
                  <p className="text-xs text-ivory-dim mt-1">{s.short_description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(s.id);
                      setServiceForm({
                        slug: s.slug,
                        display_number: s.display_number,
                        title: s.title,
                        short_description: s.short_description,
                        full_description: s.full_description,
                        deliverables: (s.deliverables || []).join(", "),
                        image_url: s.image_url || "",
                        is_active: s.is_active !== false,
                      });
                    }}
                    className="border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-gold hover:border-gold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!accessToken) return;
                      await api.adminDeleteService(accessToken, s.id);
                      loadAll();
                    }}
                    className="border border-line p-2 text-red-400 hover:border-red-400"
                    aria-label={`Delete ${s.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- LEAD DETAIL DRAWER ---------------- */}
      {selectedLead && (
        <div className="fixed inset-0 z-[140] flex justify-end bg-charcoal-deep/80" onClick={() => setSelectedLead(null)}>
          <div className="w-full max-w-md border-l border-line bg-charcoal-soft p-6 sm:p-8 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line pb-4 mb-6">
              <h2 className="font-serif text-2xl text-ivory">{selectedLead.name}</h2>
              <button type="button" onClick={() => setSelectedLead(null)} className="text-ivory-dim hover:text-ivory">
                <X className="h-5 w-5" />
              </button>
            </div>
            <dl className="space-y-3 text-sm mb-6">
              <div><dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Phone</dt><dd className="text-ivory">{selectedLead.phone || "—"}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Email</dt><dd className="text-ivory">{selectedLead.email || "—"}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Locality / Type</dt><dd className="text-ivory">{selectedLead.locality || "—"} • {selectedLead.property_type || "—"}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Budget</dt><dd className="text-ivory">{selectedLead.budget || "—"}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Projects Viewed</dt><dd className="text-ivory-muted">{selectedLead.projects_viewed?.join(", ") || "None recorded"}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-[0.2em] text-ivory-dim">Consent</dt><dd className="text-ivory-muted">{selectedLead.consent_given ? `Given (${formatDate(selectedLead.consent_at)})` : "Withdrawn / Not given"}</dd></div>
            </dl>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-1.5">Status</label>
                <select value={statusDraft} onChange={(e) => setStatusDraft(e.target.value as LeadStatus)} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-ivory-dim mb-1.5">Notes</label>
                <textarea rows={4} value={noteDraft} onChange={(e) => setNoteDraft(e.target.value)} className="w-full border border-line bg-charcoal px-3 py-2.5 text-sm text-ivory" />
              </div>
              <button type="button" onClick={saveLead} className="w-full bg-gold py-3 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
