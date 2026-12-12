import Image from "next/image";

interface CompanyMarkProps {
  company: string;
  logoImage?: string;
  logoUrl?: string;
}

export function CompanyMark({ company, logoImage, logoUrl }: CompanyMarkProps) {
  if (company === "GEICO") {
    return (
      <a
        href={logoUrl || "https://www.logo.dev/search/brands/geico.com"}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center overflow-hidden rounded-control"
      >
        <Image
          src="/assets/geico.png"
          alt={`${company} logo`}
          width={20}
          height={20}
          className="size-5 rounded-control object-cover"
        />
      </a>
    );
  }

  if (!logoImage) return null;

  return (
    <div className="inline-flex shrink-0 items-center overflow-hidden rounded-control border border-line bg-page">
      <Image
        src={logoImage}
        alt={`${company} logo`}
        width={20}
        height={20}
        className="size-5 rounded-control object-contain"
      />
    </div>
  );
}
