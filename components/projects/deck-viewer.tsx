"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { ChevronLeft, ChevronRight, Icon } from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { Segmented, SegmentedItem } from "@/components/lime/ui/segmented";
import type { DeckSlide } from "@/lib/data/projects";

type ChapterKey = "overview" | "pnl" | "roadmap" | "staffing" | "clients";

interface ChapterOption {
  key: ChapterKey;
  label: string;
  startIndex: number;
}

const CHAPTERS: ChapterOption[] = [
  { key: "overview", label: "Overview", startIndex: 0 },
  { key: "pnl", label: "P&L", startIndex: 2 },
  { key: "roadmap", label: "Roadmap", startIndex: 3 },
  { key: "staffing", label: "Staffing", startIndex: 4 },
  { key: "clients", label: "Clients", startIndex: 6 },
];

const SLIDE_EASE = [0.16, 1, 0.3, 1] as const;
const NUMBER_TIMING = { duration: 280, easing: "cubic-bezier(0.16, 1, 0.3, 1)" } as const;
const OPACITY_TIMING = { duration: 180, easing: "ease-out" } as const;

function getChapterForIndex(index: number): ChapterKey {
  if (index >= 6) return "clients";
  if (index >= 4) return "staffing";
  if (index === 3) return "roadmap";
  if (index === 2) return "pnl";
  return "overview";
}

interface DeckPagerProps {
  currentPage: number;
  totalPages: number;
  isFirst: boolean;
  isLast: boolean;
  prevRef: React.RefObject<HTMLButtonElement | null>;
  nextRef: React.RefObject<HTMLButtonElement | null>;
  onPrev: () => void;
  onNext: () => void;
}

function DeckPager({
  currentPage,
  totalPages,
  isFirst,
  isLast,
  prevRef,
  nextRef,
  onPrev,
  onNext,
}: DeckPagerProps) {
  const layoutId = useId();
  const reducedMotion = useReducedMotion();
  const layoutTransition = reducedMotion
    ? { duration: 0.01 }
    : { duration: 0.24, ease: SLIDE_EASE };

  return (
    <LayoutGroup id={layoutId}>
      <NumberFlowGroup>
        <div className="flex shrink-0 items-center gap-1.5">
          <motion.div layout transition={layoutTransition}>
            <Button
              ref={prevRef}
              type="button"
              variant="secondary"
              size="icon-sm"
              disabled={isFirst}
              aria-label="Previous slide"
              onClick={onPrev}
            >
              <Icon icon={ChevronLeft} size={16} />
            </Button>
          </motion.div>

          <motion.div
            layout
            transition={layoutTransition}
            className="inline-flex h-(--control-sm) items-center justify-center rounded-control border border-line bg-raised px-3 font-mono text-xs font-medium tabular-nums text-fg select-none"
          >
            <NumberFlow
              value={currentPage}
              transformTiming={NUMBER_TIMING}
              spinTiming={NUMBER_TIMING}
              opacityTiming={OPACITY_TIMING}
            />
            <span className="mx-1 text-fg-3">/</span>
            <span>{totalPages}</span>
          </motion.div>

          <motion.div layout transition={layoutTransition}>
            <Button
              ref={nextRef}
              type="button"
              variant="secondary"
              size="icon-sm"
              disabled={isLast}
              aria-label="Next slide"
              onClick={onNext}
            >
              <Icon icon={ChevronRight} size={16} />
            </Button>
          </motion.div>
        </div>
      </NumberFlowGroup>
    </LayoutGroup>
  );
}

interface DeckViewerProps {
  slides: DeckSlide[];
  deckTitle: string;
}

export function DeckViewer({ slides, deckTitle }: DeckViewerProps) {
  const reducedMotion = useReducedMotion();
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [announcement, setAnnouncement] = useState("");

  const activeSlide = slides[currentIndex] ?? slides[0];
  const activeChapter = getChapterForIndex(currentIndex);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === slides.length - 1;
  const progress = (currentIndex + 1) / slides.length;

  const goToSlide = useCallback(
    (targetIndex: number, focusRedirectSource?: "prev" | "next") => {
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
      if (clamped === currentIndex) return;

      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);

      const slide = slides[clamped];
      if (slide) {
        setAnnouncement(`Slide ${clamped + 1} of ${slides.length}: ${slide.title}`);
      }

      if (focusRedirectSource === "prev" && clamped === 0) {
        window.requestAnimationFrame(() => {
          nextBtnRef.current?.focus();
        });
      } else if (focusRedirectSource === "next" && clamped === slides.length - 1) {
        window.requestAnimationFrame(() => {
          prevBtnRef.current?.focus();
        });
      }
    },
    [currentIndex, slides],
  );

  // Preload adjacent slides so transitions stay instant
  useEffect(() => {
    const preload = (idx: number) => {
      const target = slides[idx];
      if (!target) return;
      const img = new window.Image();
      img.src = target.image;
    };
    preload(currentIndex + 1);
    preload(currentIndex - 1);
  }, [currentIndex, slides]);

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(currentIndex - 1, "prev");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(currentIndex + 1, "next");
    } else if (event.key === "Home") {
      event.preventDefault();
      goToSlide(0, "prev");
    } else if (event.key === "End") {
      event.preventDefault();
      goToSlide(slides.length - 1, "next");
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    }
  };

  const handleChapterChange = (value: string) => {
    const target = CHAPTERS.find((chapter) => chapter.key === value);
    if (target) {
      goToSlide(target.startIndex);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: reducedMotion ? 0 : dir * 24,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: reducedMotion ? 0 : dir * -24,
    }),
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${deckTitle} slide viewer`}
      className="flex flex-col gap-3"
    >
      {/* Section Heading & Current Category */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-fg">Presentation deck</h2>
        <Badge variant="neutral">{activeSlide.section}</Badge>
      </div>

      {/* Main Viewer Card */}
      <Card variant="surface" className="gap-3 p-3 sm:p-4">
        {/* Top Bar: Segmented Section Switcher + Top-Right Arrow Pager (Uniform 32px height) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Segmented
            aria-label="Deck section"
            size="sm"
            value={activeChapter}
            onValueChange={handleChapterChange}
          >
            {CHAPTERS.map((chapter) => (
              <SegmentedItem key={chapter.key} value={chapter.key}>
                {chapter.label}
              </SegmentedItem>
            ))}
          </Segmented>

          <DeckPager
            currentPage={currentIndex + 1}
            totalPages={slides.length}
            isFirst={isFirst}
            isLast={isLast}
            prevRef={prevBtnRef}
            nextRef={nextBtnRef}
            onPrev={() => goToSlide(currentIndex - 1, "prev")}
            onNext={() => goToSlide(currentIndex + 1, "next")}
          />
        </div>

        {/* Single-Slide Animated 16:9 Stage */}
        <div
          tabIndex={0}
          role="group"
          aria-roledescription="slide"
          aria-label={`${currentIndex + 1} of ${slides.length}: ${activeSlide.title}`}
          onKeyDown={handleStageKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-video w-full overflow-hidden rounded-field border border-line bg-page focus-visible:outline-offset-2"
        >
          <AnimatePresence initial={false} mode="popLayout" custom={direction}>
            <motion.div
              key={activeSlide.page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: reducedMotion ? 0.08 : 0.22,
                ease: SLIDE_EASE,
              }}
              className="size-full bg-page"
            >
              <Image
                src={activeSlide.image}
                alt={`Slide ${activeSlide.page}: ${activeSlide.title}`}
                width={1920}
                height={1080}
                unoptimized
                priority
                className="size-full object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Progress Track */}
        <div className="h-0.5 w-full overflow-hidden rounded-control bg-surface-2">
          <motion.div
            animate={{ scaleX: progress }}
            transition={{ duration: reducedMotion ? 0.05 : 0.24, ease: SLIDE_EASE }}
            className="h-full origin-left bg-fg"
          />
        </div>

        {/* Fixed-Height Slide Caption */}
        <div className="flex h-24 min-w-0 flex-col gap-0.5 overflow-hidden sm:h-16">
          <p className="truncate text-sm font-semibold text-fg">{activeSlide.title}</p>
          <p className="line-clamp-3 text-sm text-fg-2 sm:line-clamp-2">
            {activeSlide.takeaway}
          </p>
        </div>
      </Card>

      {/* Polite live announcement for screen readers */}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
