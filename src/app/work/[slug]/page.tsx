import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND, WORK } from "@/config";
import { MotionProvider } from "@/components/demeure/motion";
import { Nav, Footer } from "@/components/demeure/sections";
import { ProjectDetail } from "@/components/demeure/project-detail";

export function generateStaticParams() {
  return WORK.all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK.all.find((p) => p.slug === slug);
  if (!project) return { title: BRAND.mark };
  return {
    title: `${project.name} — ${BRAND.mark}`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = WORK.all.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = WORK.all[index];
  const nextProject = WORK.all[(index + 1) % WORK.all.length];

  return (
    <MotionProvider>
      <Nav />
      <main className="relative overflow-x-clip">
        <ProjectDetail project={project} nextProject={nextProject} />
      </main>
      <Footer />
    </MotionProvider>
  );
}
