"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Icon, PresentationFile } from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { ProjectToolBadge } from "@/components/projects/project-tool-badge";
import type { ProjectData } from "@/lib/data/projects";

interface ProjectCardProps {
  project: ProjectData;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card variant="surface" className="gap-3 p-5">
      {/* Title & Tool Logo */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-0.5">
          <p className="text-base font-semibold text-fg">{project.title}</p>
          <p className="text-xs text-fg-3">{project.workSummary}</p>
        </div>
        <ProjectToolBadge
          toolKey={project.toolKey}
          label={project.toolName}
          className="mt-1 sm:mt-0"
        />
      </div>

      {/* Deck Cover Preview for Presentation Projects */}
      {project.deck && (
        <Link
          href={`/projects/${project.slug}`}
          className="flex flex-col gap-3 rounded-field border border-line bg-page p-3 transition-colors hover:bg-surface-2 sm:flex-row sm:items-center"
        >
          <div className="aspect-video w-full shrink-0 overflow-hidden rounded-sm border border-line bg-page sm:w-40">
            <Image
              src={project.deck.slides[0].image}
              alt={`${project.title} cover slide`}
              width={1920}
              height={1080}
              unoptimized
              priority
              sizes="(max-width: 640px) 100vw, 160px"
              className="size-full object-contain"
            />
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex items-center gap-1.5 text-sm font-medium text-fg">
              <Icon icon={PresentationFile} size={16} />
              <span>{project.deck.slideCount}-slide monthly review deck</span>
            </div>
            <p className="text-sm text-fg-2">
              Includes P&amp;L income statement, 2027 to 2028 roadmap, staffing variance, and 7 client reviews.
            </p>
          </div>
        </Link>
      )}

      {/* Description / Summary */}
      <p className="text-sm text-fg-2">{project.description}</p>

      {/* Key Outcomes + Right-Aligned Arrow Action */}
      <div className="flex items-end justify-between gap-3 pt-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-fg-3">Business decision:</span>
          {project.results.map((item) => (
            <Badge key={item.label} variant="accent">
              <span className="font-semibold tabular-nums text-fg">{item.metric}</span>
              <span className="text-fg-2">{item.label}</span>
            </Badge>
          ))}
        </div>

        <Button
          nativeButton={false}
          variant={project.deck ? "primary" : "secondary"}
          size="icon"
          aria-label={project.ctaLabel}
          render={<Link href={`/projects/${project.slug}`} />}
        >
          <Icon icon={ArrowRight} size={20} />
        </Button>
      </div>
    </Card>
  );
}
