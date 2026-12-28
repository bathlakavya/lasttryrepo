"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { useAuth } from "@/components/lead/AuthProvider";
import { api } from "@/lib/api";
import type { Project } from "@/lib/types";
import { MagneticButton } from "@/components/motion/MagneticButton";

/**
 * Project Detail view:
 * Public visitors see the hero visual + summary.
 * Full concept, materials, finishes, estimate details, and full gallery
 * are fetched from the FastAPI backend and enforced server-side.
 */
export function ProjectDetailClient({
  slug,
  fallbackProject,
}: {
  slug: string;
  fallbackProject: Project | null;
}) {
  const { accessToken, openAuthModal, loading: authLoading } = useAuth();
  const [project, setProject] = useState<Project | null>(fallbackProject);
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);

  const [demoUnlocked, setDemoUnlocked] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    setLoading(true);
    api
      .getProjectDetail(slug, accessToken)
      .then((res) => {
        if (!active) return;
        setProject(res.project);
        setUnlocked(res.unlocked);
      })
      .catch(() => {
        if (!active) return;
        setProject(fallbackProject);
        setUnlocked(demoUnlocked);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, accessToken, authLoading, fallbackProject, demoUnlocked]);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-36 text-center">
        <p className="font-serif text-3xl text-ivory">Project not found.</p>
        <Link href="/projects" className="mt-6 inline-block text-xs uppercase tracking-[0.22em] text-gold">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-32 pb-24">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-ivory-muted hover:text-gold transition-colors mb-8"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All Projects
      </Link>

      <div className="border-b border-line pb-10 mb-12">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
          {project.category} • {project.location}
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory leading-[1.08]">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base text-ivory-muted leading-relaxed">
          {project.short_description}
        </p>
      </div>

      {/* Lead cover photo */}
      <div className="aspect-[16/9] w-full overflow-hidden border border-line bg-charcoal-soft mb-14">
        <img
          src={project.cover_image_url || "/images/living-hero.jpg"}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>

      {loading ? (
        <div className="py-12 text-xs uppercase tracking-[0.24em] text-ivory-dim">
          Loading project specification...
        </div>
      ) : unlocked ? (
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-3">
                Design Concept
              </p>
              <p className="font-serif text-2xl sm:text-3xl font-light text-ivory leading-snug">
                {project.design_concept}
              </p>
            </div>
            <div className="lg:col-span-5 border border-line bg-charcoal-soft p-7 space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                Project Details
              </p>
              <dl className="divide-y divide-line text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-ivory-dim">Location</dt>
                  <dd className="text-ivory">{project.location}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-ivory-dim">Area</dt>
                  <dd className="text-ivory">{project.area_sqft || "To be supplied"}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-ivory-dim">Year</dt>
                  <dd className="text-ivory">{project.year || "To be supplied"}</dd>
                </div>
                {project.details &&
                  Object.entries(project.details).map(([k, v]) => (
                    <div key={k} className="flex justify-between py-2.5 gap-4">
                      <dt className="text-ivory-dim">{k}</dt>
                      <dd className="text-ivory text-right">{String(v)}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-line pt-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-4">
                Materials Palette
              </p>
              <ul className="space-y-2 text-sm text-ivory-muted">
                {(project.materials || []).map((m) => (
                  <li key={m} className="border-b border-line pb-2">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-4">
                Finishes &amp; Surfaces
              </p>
              <ul className="space-y-2 text-sm text-ivory-muted">
                {(project.finishes || []).map((f) => (
                  <li key={f} className="border-b border-line pb-2">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {project.images && project.images.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-line pt-12">
              {project.images.map((img) => (
                <figure key={img.id} className="border border-line bg-charcoal-soft overflow-hidden">
                  <img
                    src={img.image_url}
                    alt={img.alt_text}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  {img.caption && (
                    <figcaption className="px-4 py-3 text-xs text-ivory-dim">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          <div className="border-t border-line pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-serif text-3xl text-ivory">Inspired by this direction?</p>
              <p className="text-sm text-ivory-dim mt-1">
                Book a private consultation to receive a tailored estimate for your Patna space.
              </p>
            </div>
            <MagneticButton href="/consultation" variant="primary">
              Book a Consultation
            </MagneticButton>
          </div>
        </div>
      ) : (
        /* Server-enforced gated specification prompt */
        <div className="border border-line-gold bg-charcoal-soft p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <Lock className="h-6 w-6 text-gold mx-auto mb-4" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2">
            Full Dossier Protected
          </p>
          <h2 className="font-serif text-3xl font-light text-ivory">
            Sign in to view full specifications &amp; estimates
          </h2>
          <p className="mt-3 text-sm text-ivory-muted leading-relaxed">
            The complete design concept, material palette, finish schedule, full gallery, and
            estimate guidance are delivered only to signed-in visitors (enforced on our server).
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                openAuthModal(
                  "Sign in with Google (or request a callback) to unlock this project dossier.",
                  slug
                )
              }
              className="bg-gold px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal-deep hover:bg-gold-light transition-colors"
            >
              Continue with Google / Unlock
            </button>
            <button
              type="button"
              onClick={() => {
                setDemoUnlocked(true);
                setUnlocked(true);
              }}
              className="border border-line px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory-muted hover:border-gold hover:text-ivory transition-colors"
            >
              Preview Demo Dossier
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
