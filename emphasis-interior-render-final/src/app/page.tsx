import { api } from "@/lib/api";
import { PLACEHOLDER_PROJECTS, PLACEHOLDER_SERVICES } from "@/lib/constants";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { MaterialPalette } from "@/components/home/MaterialPalette";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { FeaturedGallery } from "@/components/home/FeaturedGallery";
import { ProcessStory } from "@/components/home/ProcessStory";
import { LookbookStrip } from "@/components/home/LookbookStrip";
import { CtaSection } from "@/components/home/CtaSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let projects = PLACEHOLDER_PROJECTS.filter((p) => p.featured);
  let services = PLACEHOLDER_SERVICES;

  try {
    const [prjRes, srvRes] = await Promise.all([
      api.getProjects(undefined, true),
      api.getServices(),
    ]);
    if (prjRes.configured && prjRes.projects.length > 0) projects = prjRes.projects;
    if (srvRes.configured && srvRes.services.length > 0) services = srvRes.services;
  } catch {
    // Graceful placeholder fallback when backend is not running yet
  }

  return (
    <>
      <HeroSection />
      <AboutPreview />
      <MaterialPalette />
      <ServicesShowcase services={services} />
      <FeaturedGallery projects={projects} />
      <ProcessStory />
      <LookbookStrip />
      <CtaSection />
    </>
  );
}
