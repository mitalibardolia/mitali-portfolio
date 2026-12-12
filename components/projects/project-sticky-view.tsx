"use client";

import { useRef } from "react";
import { StickySubHeader } from "@/components/layout/sticky-sub-header";
import { Badge } from "@/components/lime/ui/badge";
import { ProjectToolBadge } from "@/components/projects/project-tool-badge";
import type { ProjectOutcome, ProjectToolKey } from "@/lib/data/projects";

interface ProjectStickyViewProps {
  title: string;
  workSummary: string;
  period: string;
  toolKey: ProjectToolKey;
  toolName: string;
  results: ProjectOutcome[];
  children: React.ReactNode;
}

export function ProjectStickyView({
  title,
  workSummary,
  period,
  toolKey,
  toolName,
  results,
  children,
}: ProjectStickyViewProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <>
      <StickySubHeader
        title={title}
        titleRef={titleRef}
        trailing={<Badge variant="neutral">{period}</Badge>}
      />

      {/* Main Content Area */}
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
        {/* 1. Project Header & Key Impact Pills */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ProjectToolBadge toolKey={toolKey} label={toolName} />
          </div>

          <div className="flex flex-col gap-1.5">
            <h1
              ref={titleRef}
              className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
            >
              {title}
            </h1>
            <p className="text-base text-fg-2">{workSummary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {results.map((item) => (
              <Badge key={item.label} variant="accent">
                <span className="font-semibold tabular-nums text-fg">{item.metric}</span>
                <span className="text-fg-2">{item.label}</span>
              </Badge>
            ))}
          </div>
        </section>

        {children}
      </main>
    </>
  );
}
