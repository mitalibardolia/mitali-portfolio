"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { PROFILE } from "@/lib/data/documents";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isResume = pathname === "/resume";
  const isRecommendation = pathname === "/recommendation";

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-line bg-page px-4 sm:px-6">
      <Link
        href="/"
        className="truncate text-sm font-semibold tracking-tight text-fg hover:text-fg-2"
      >
        {PROFILE.name}
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-1.5 sm:gap-2">
        <Button
          nativeButton={false}
          variant={isResume ? "secondary" : "ghost"}
          size="sm"
          aria-current={isResume ? "page" : undefined}
          render={<Link href="/resume" />}
        >
          Resume
        </Button>

        <Button
          nativeButton={false}
          variant={isRecommendation ? "secondary" : "ghost"}
          size="sm"
          aria-current={isRecommendation ? "page" : undefined}
          render={<Link href="/recommendation" />}
        >
          <span className="sm:hidden">Letter</span>
          <span className="hidden sm:inline">Recommendation</span>
        </Button>

        <CopyButton
          value={PROFILE.email}
          variant="ghost"
          size="sm"
          className="hidden sm:inline-flex"
        />

        {isHome ? (
          <Button variant="solid" size="sm" onClick={handleContactClick}>
            Contact
          </Button>
        ) : (
          <Button
            nativeButton={false}
            variant="solid"
            size="sm"
            render={<Link href="/#contact" />}
          >
            Contact
          </Button>
        )}
      </nav>
    </header>
  );
}
