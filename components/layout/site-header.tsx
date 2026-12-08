"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";

const CONTACT_EMAIL = "mitalibardolia26@gmail.com";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-page px-4 sm:px-6">
      <Link href="/" className="text-sm font-semibold tracking-tight text-fg hover:text-fg-2">
        Mitali Bardolia
      </Link>

      <div className="flex items-center gap-2">
        <CopyButton value={CONTACT_EMAIL} variant="ghost" size="sm" />
        {isHome ? (
          <Button variant="solid" size="sm" onClick={handleContactClick}>
            Contact
          </Button>
        ) : (
          <Button nativeButton={false} variant="solid" size="sm" render={<Link href="/#contact" />}>
            Contact
          </Button>
        )}
      </div>
    </header>
  );
}
