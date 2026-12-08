"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Icon } from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { ProjectToolBadge } from "@/components/projects/project-tool-badge";
import type { ProjectOutcome, ProjectToolKey } from "@/lib/data/projects";

const HEADER_EASE = [0.16, 1, 0.3, 1] as const;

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
  const [showStickyTitle, setShowStickyTitle] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show centered sticky title only after the main h1 scrolls above the sticky bars (104px)
        const passedAbove = !entry.isIntersecting && entry.boundingClientRect.top < 112;
        setShowStickyTitle(passedAbove);
      },
      {
        rootMargin: "-104px 0px 0px 0px",
        threshold: 0,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Pinned Sub-Header just below the persistent main SiteHeader */}
      <div className="sticky top-14 z-20 border-b border-line bg-page">
        <div className="mx-auto grid h-12 w-full max-w-4xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
          <Button
            nativeButton={false}
            variant="ghost"
            size="sm"
            aria-label="Back to portfolio"
            render={<Link href="/" />}
          >
            <Icon icon={ArrowLeft} size={16} />
            <span>Back</span>
          </Button>

          <motion.p
            initial={false}
            animate={{
              opacity: showStickyTitle ? 1 : 0,
              y: reducedMotion ? 0 : showStickyTitle ? 0 : 6,
            }}
            transition={{
              duration: reducedMotion ? 0.01 : 0.22,
              ease: HEADER_EASE,
            }}
            aria-hidden={!showStickyTitle}
            className="pointer-events-none truncate text-center text-sm font-semibold text-fg"
          >
            {title}
          </motion.p>

          <Badge variant="neutral">{period}</Badge>
        </div>
      </div>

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
