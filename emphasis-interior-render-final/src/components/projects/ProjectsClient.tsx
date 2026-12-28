"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import type { Project, ProjectCategory } from "@/lib/types";

export function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [lightbox, setLightbox] = useState<Project | null>(null);

  const filtered =
    category === "All"
      ? initialProjects
      : initialProjects.filter((p) => p.category === category);

  return (
    <div>
      {/* Animated filter bar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line pb-6 mb-12">
        {PROJECT_CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`relative px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] transition-colors ${
                active ? "text-charcoal-deep" : "text-ivory-muted hover:text-ivory border border-line"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-gold -z-10"
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Animated grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div
                data-cursor="project"
                className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-charcoal-soft"
              >
                <Link href={`/projects/${project.slug}`} className="block h-full w-full">
                  <img
                    src={project.cover_image_url || "/images/living-hero.jpg"}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setLightbox(project)}
                  aria-label={`Preview ${project.title} full screen`}
                  className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center border border-line bg-charcoal-deep/80 text-ivory backdrop-blur-sm opacity-90 hover:border-gold hover:text-gold transition-colors"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
                <span className="absolute left-4 top-4 border border-line bg-charcoal-deep/75 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  {project.category}
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-5">
                <div>
                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="font-serif text-2xl sm:text-3xl font-light text-ivory group-hover:text-gold-light transition-colors">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-ivory-dim">
                    {project.location}
                  </p>
                  <p className="mt-3 text-sm text-ivory-muted leading-relaxed line-clamp-2">
                    {project.short_description}
                  </p>
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="shrink-0 text-[10px] uppercase tracking-[0.22em] text-gold hover:text-gold-light"
                >
                  Details →
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-ivory-dim">
          No projects published in this category yet.
        </p>
      )}

      {/* Full-screen lightbox preview */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-charcoal-deep/95 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-6 top-6 text-ivory-muted hover:text-gold"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <img
                src={lightbox.cover_image_url || "/images/living-hero.jpg"}
                alt={lightbox.title}
                className="max-h-[76vh] w-full object-contain border border-line"
              />
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-2xl text-ivory">{lightbox.title}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-ivory-dim">
                    {lightbox.category} • {lightbox.location}
                  </p>
                </div>
                <Link
                  href={`/projects/${lightbox.slug}`}
                  className="border border-gold px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-charcoal-deep transition-colors"
                >
                  Open Project Details
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
