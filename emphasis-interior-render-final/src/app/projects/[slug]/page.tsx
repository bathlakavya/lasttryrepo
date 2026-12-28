import { PLACEHOLDER_PROJECTS } from "@/lib/constants";
import { ProjectDetailClient } from "@/components/projects/ProjectDetailClient";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fallback = PLACEHOLDER_PROJECTS.find((p) => p.slug === slug) || null;
  return <ProjectDetailClient slug={slug} fallbackProject={fallback} />;
}
