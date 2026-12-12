import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Badge } from "@/components/lime/ui/badge";
import { Card } from "@/components/lime/ui/card";
import { List, ListItem } from "@/components/lime/ui/list";
import { Separator } from "@/components/lime/ui/separator";
import { DeckViewer } from "@/components/projects/deck-viewer";
import { ProjectStickyView } from "@/components/projects/project-sticky-view";
import { ProjectToolBadge } from "@/components/projects/project-tool-badge";
import { DocumentsList } from "@/components/documents/documents-list";
import { getProjectBySlug, projects } from "@/lib/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project not found | Mitali Bardolia",
    };
  }
  return {
    title: `${project.title} | Mitali Bardolia`,
    description: project.workSummary,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <ProjectStickyView
      title={project.title}
      workSummary={project.workSummary}
      period={project.period}
      toolKey={project.toolKey}
      toolName={project.toolName}
      results={project.results}
    >
      {/* 2. Responsive Slide Deck Viewer */}
      {project.deck && (
        <DeckViewer slides={project.deck.slides} deckTitle={project.title} />
      )}

      {/* 3. Key Financial & Operational Figures */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-fg">Key figures and takeaways</h2>
        <List variant="grouped">
          {project.keyFigures.map((item) => (
            <ListItem
              key={item.label}
              title={item.label}
              description={item.detail}
              trailing={<Badge variant="accent">{item.value}</Badge>}
            />
          ))}
        </List>
      </section>

      {/* 4. Scope & Methodology */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-fg">Scope and methodology</h2>
        <Card variant="surface" className="gap-4 p-5">
          <p className="text-sm text-fg-2">{project.description}</p>
          <Separator />
          <ul className="flex flex-col gap-2.5 text-sm text-fg-2">
            {project.methodology.map((step) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-control bg-fg-3" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-xs font-medium text-fg-3">Tools used:</span>
            {project.stack.map((tool) => (
              <ProjectToolBadge key={tool} toolKey={tool} />
            ))}
          </div>
        </Card>
      </section>

      <Separator />

      {/* 5. Other Projects Navigation */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-fg">Other projects</h2>
        <List variant="grouped">
          {relatedProjects.map((item) => (
            <ListItem
              key={item.id}
              href={`/projects/${item.slug}`}
              title={item.title}
              description={item.workSummary}
            />
          ))}
        </List>
      </section>

      {/* 6. Supporting Documents */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-fg">Resume and recommendation</h2>
        <DocumentsList />
      </section>
    </ProjectStickyView>
  );
}

function ProjectDetailFallback() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 pt-8 sm:px-6" aria-busy="true">
      <div className="h-8 w-2/3 rounded-field bg-surface" />
      <div className="aspect-video w-full rounded-panel bg-surface" />
      <div className="h-32 w-full rounded-panel bg-surface" />
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
