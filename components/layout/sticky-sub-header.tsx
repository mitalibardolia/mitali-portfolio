"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Icon } from "@/components/lime/icon";
import { Button } from "@/components/lime/ui/button";

const HEADER_EASE = [0.16, 1, 0.3, 1] as const;

interface StickySubHeaderProps {
  title: string;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  backHref?: string;
  backLabel?: string;
  trailing?: React.ReactNode;
}

export function StickySubHeader({
  title,
  titleRef,
  backHref = "/",
  backLabel = "Back",
  trailing,
}: StickySubHeaderProps) {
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
  }, [titleRef]);

  return (
    <div className="sticky top-14 z-20 border-b border-line bg-page print:hidden">
      <div className="mx-auto grid h-12 w-full max-w-4xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
        <Button
          nativeButton={false}
          variant="ghost"
          size="sm"
          aria-label="Back to portfolio"
          render={<Link href={backHref} />}
        >
          <Icon icon={ArrowLeft} size={16} />
          <span>{backLabel}</span>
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

        <div className="flex items-center justify-end gap-2">{trailing}</div>
      </div>
    </div>
  );
}
