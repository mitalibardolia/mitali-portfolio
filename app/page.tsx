"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Python from "@thesvg/react/python";
import Snowflake from "@thesvg/react/snowflake";
import Postgresql from "@thesvg/react/postgresql";
import RLang from "@thesvg/react/r-lang";
import Tableau from "@thesvg/react/tableau";
import MicrosoftPowerBi from "@thesvg/react/microsoft-power-bi";
import MicrosoftExcel from "@thesvg/react/microsoft-excel";
import MicrosoftPowerpoint from "@thesvg/react/microsoft-powerpoint";
import GoogleSheets from "@thesvg/react/google-sheets";
import Jupyter from "@thesvg/react/jupyter";
import LinkedIn from "@thesvg/react/linkedin";
import { Button } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { Badge } from "@/components/lime/ui/badge";
import { Separator } from "@/components/lime/ui/separator";
import { List, ListItem } from "@/components/lime/ui/list";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { Icon, Building, Location, Calendar } from "@/components/lime/icon";

interface ProjectOutcome {
  metric: string;
  label: string;
}

interface ProjectData {
  id: string;
  title: string;
  workSummary: string;
  results: ProjectOutcome[];
  description: string;
  tool: {
    name: string;
    icon: React.ComponentType<{ className?: string }>;
  };
}

export const PROFILE = {
  name: "Mitali Bardolia",
  email: "mitalibardolia26@gmail.com",
  location: "Chicago, IL",
  headline:
    "Senior Financial Planning & Analysis Analyst specializing in predictive forecasting, risk modeling, and quantitative capital allocation.",
  linkedin: "https://www.linkedin.com/in/mitali-bardolia/",
} as const;

const projects: ProjectData[] = [
  {
    id: "portfolio-optimization",
    title: "Optimal portfolio construction and Markowitz optimization",
    workSummary: "Modern portfolio theory and CAPM capital allocation in R",
    results: [
      { metric: "$100K", label: "capital allocated" },
      { metric: "+18%", label: "risk-adjusted yield" },
      { metric: "1.84", label: "optimal Sharpe ratio" },
    ],
    description:
      "Constructed Naïve, Custom, and Optimal Markowitz portfolios with 10 asset classes. Calculated variance-covariance matrices, systematic risk (Beta), and efficient frontiers to maximize risk-adjusted yields.",
    tool: {
      name: "R",
      icon: RLang,
    },
  },
  {
    id: "banking-risk-stress-test",
    title: "Institutional banking risk and liquidity stress testing",
    workSummary: "Value-at-Risk (VaR) and Basel III liquidity compliance modeling",
    results: [
      { metric: "99% CI", label: "parametric VaR" },
      { metric: "Basel III", label: "LCR & NSFR stress" },
      { metric: "3", label: "tier-1 institutions" },
    ],
    description:
      "Evaluated balance sheet credit, market, and liquidity exposures at Wells Fargo, UBS, and Goldman Sachs. Simulated Value-at-Risk and liquidity coverage ratios under severe macroeconomic shock scenarios.",
    tool: {
      name: "Python",
      icon: Python,
    },
  },
  {
    id: "claims-predictive-engine",
    title: "Predictive claims inflation and vehicle trend analytics",
    workSummary: "Automated macroeconomic risk modeling and CPI linking at GEICO",
    results: [
      { metric: "40%", label: "efficiency gain" },
      { metric: "+14%", label: "cost forecast accuracy" },
      { metric: "20%", label: "risk mitigated" },
    ],
    description:
      "Engineered automated CPI-linked forecasting scripts in Python to evaluate supply chain disruptions, EV parts trends, and total loss inflation across ~35% of regional claim volume.",
    tool: {
      name: "Snowflake",
      icon: Snowflake,
    },
  },
  {
    id: "land-allocation-dcf",
    title: "Capital budgeting and commercial land allocation valuation",
    workSummary: "Discounted cash flow (DCF) feasibility and sensitivity modeling",
    results: [
      { metric: "3-tier", label: "DCF / NPV / IRR model" },
      { metric: "10%–20%", label: "sensitivity matrix" },
      { metric: "0%", label: "margin variance" },
    ],
    description:
      "Architected multi-year financial projections to determine project feasibility. Performed DCF valuations with terminal growth assumptions and a 10%–20% land acquisition sensitivity analysis to de-risk investment capital.",
    tool: {
      name: "Excel",
      icon: MicrosoftExcel,
    },
  },
];

interface ExperienceItem {
  logoUrl?: string;
  logoImage?: string;
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  highlight?: string;
  description: string;
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    logoUrl: "https://www.logo.dev/search/brands/geico.com",
    logoImage: "/assets/geico.png",
    id: "geico-sr-fpa",
    role: "Senior FP&A analyst",
    company: "GEICO",
    location: "Chicago, IL",
    period: "Feb 2026 – Present",
    isCurrent: true,
    highlight: "$25M unit",
    description:
      "Direct FP&A for the $25M Emerging Business unit across 6+ client portfolios targeting 40% YoY growth. Architect multi-year forecasting models, dynamic FTE capacity frameworks, and unit-cost pricing in Snowflake SQL and Python for C-suite executive presentations.",
    skills: ["Snowflake", "Python", "P&L management", "Power BI"],
  },
  {
    logoUrl: "https://www.logo.dev/search/brands/geico.com",
    logoImage: "/assets/geico.png",
    id: "geico-fpa",
    role: "FP&A analyst",
    company: "GEICO",
    location: "Chicago, IL",
    period: "Sep 2024 – Jan 2026",
    highlight: "Auto damage",
    description:
      "Managed financial and operational data for Auto Damage portfolio (~35% regional volume). Automated inflation-adjusted vehicle trend models with CPI-linked Python scripts (40% efficiency boost) and mitigated exposure by up to 20% in ERM alignment.",
    skills: ["Claims analytics", "CPI modeling", "ERM risk", "SQL"],
  },
  {
    logoUrl: "https://www.logo.dev/search/brands/geico.com",
    logoImage: "/assets/geico.png",
    id: "geico-intern",
    role: "Analyst intern",
    company: "GEICO",
    location: "Chevy Chase, MD",
    period: "Jun 2024 – Aug 2024",
    description:
      "Optimized enterprise data infrastructure using SQL, boosting data extraction efficiency by 30% and improving reporting turnaround times. Presented analytical findings directly to senior leadership.",
    skills: ["SQL", "Data infrastructure", "Executive presentation"],
  },
  {
    logoImage: "/assets/skywalker.png",
    id: "skywalker-intern",
    role: "Analyst intern",
    company: "Skywalker Property Partners",
    location: "Bedford, TX",
    period: "Jan 2024 – May 2024",
    description:
      "Developed M&A cash flow forecasts in Excel, abstracted commercial lease agreements, and audited 1,000+ invoices with zero margin variance to protect operational expenditure.",
    skills: ["M&A cash flows", "Lease abstraction", "Excel"],
  },
  {
    logoUrl: "/assets/uta.jpeg",
    logoImage: "/assets/uta.jpeg",
    id: "uta-assistant",
    role: "Post award student assistant",
    company: "University of Texas at Arlington",
    location: "Arlington, TX",
    period: "Aug 2023 – Jan 2024",
    description:
      "Managed research award closures in Excel and streamlined record management, cutting retrieval time by 50% across grant cycles.",
    skills: ["Grant accounting", "Compliance", "Excel"],
  },
  {
    id: "ranjit-analyst",
    role: "Finance analyst",
    company: "Ranjit Galledar & Company",
    location: "Gujarat, India",
    period: "Sep 2021 – Nov 2022",
    description:
      "Conducted DCF, NPV, and IRR valuations across 100+ corporate clients. Designed automated financial models and reporting dashboards driving 30% operational cost savings.",
    skills: ["DCF / NPV / IRR", "Financial modeling", "Corporate valuation"],
  },
];

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  badge?: string;
}

const certificates: CertificateItem[] = [
  {
    id: "sie",
    title: "Securities Industry Essentials (SIE)",
    issuer: "FINRA",
    date: "Jan 2026",
    badge: "Active",
    image: "/assets/certificates/finra-sie.svg",
  },
  {
    id: "financial-modeling",
    title: "Financial modeling and forecasting",
    issuer: "LinkedIn Learning",
    date: "Apr 2024",
    image: "/assets/certificates/linkedin-financial-modeling.svg",
  },
  {
    id: "capital-markets",
    title: "Understanding of capital markets",
    issuer: "LinkedIn Learning",
    date: "Aug 2023",
    image: "/assets/certificates/linkedin-capital-markets.svg",
  },
  {
    id: "bmc",
    title: "Bloomberg Market Concept (BMC)",
    issuer: "Bloomberg",
    date: "Apr 2023",
    image: "/assets/certificates/bloomberg-bmc.svg",
  },
  {
    id: "ca-icai",
    title: "Chartered Accountant (Foundation & Intermediate)",
    issuer: "The Institute of Chartered Accountants of India (ICAI)",
    date: "Nov 2018",
    image: "/assets/certificates/icai-ca.svg",
  },
];

function BloombergIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5v7a1.5 1.5 0 0 1-1.5 1.5H3.5A1.5 1.5 0 0 1 2 10.5v-7zM3.5 3a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5h-9zM1 13.5A.5.5 0 0 1 1.5 13h13a.5.5 0 0 1 0 1h-13a.5.5 0 0 1-.5-.5z" />
      <path d="M4.5 5.5a.5.5 0 0 1 .5-.5h2a1.5 1.5 0 0 1 1.1 2.5A1.5 1.5 0 0 1 7 10H5a.5.5 0 0 1-.5-.5v-4zm1 .5v1.5h1.5a.5.5 0 0 0 0-1H5.5zm0 2.5V9H7a.5.5 0 0 0 0-1H5.5z" />
    </svg>
  );
}

function StataIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2 3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3zm2 2.5v1h2v5.5h1.5V6.5h2v-1H4z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh bg-page text-fg">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-line bg-page px-4 sm:px-6">
        <a href="#" className="text-sm font-semibold tracking-tight text-fg hover:text-fg-2">
          {PROFILE.name}
        </a>
        <div className="flex items-center gap-2">
          <CopyButton value={PROFILE.email} variant="ghost" size="sm" />
          <Button
            variant="solid"
            size="sm"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-4 pt-8 pb-20 sm:px-6 sm:pt-12"
      >
        {/* 1. Hero / Key Details Section */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">GEICO</Badge>
            <span className="text-xs text-fg-3">{PROFILE.location}</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {PROFILE.name}
          </h1>

          <p className="text-base text-fg-2">
            {PROFILE.headline}
          </p>

          <div className="mt-2 flex items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in touch
            </Button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button variant="secondary" size="md">
                <LinkedIn className="size-4" />
                LinkedIn
              </Button>
            </a>
          </div>
        </section>

        {/* 2. Key Metrics Row */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Card
            variant="surface"
            className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
          >
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-fg tabular-nums leading-none">
              $10M+
            </span>
            <span className="text-xs font-medium text-fg-3 leading-snug">
              Growth Modeled
            </span>
          </Card>

          <Card
            variant="surface"
            className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
          >
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-fg tabular-nums leading-none">
              $5M–$10M
            </span>
            <span className="text-xs font-medium text-fg-3 leading-snug">
              Capital Assessed
            </span>
          </Card>

          <Card
            variant="surface"
            className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
          >
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-fg tabular-nums leading-none">
              $200K+
            </span>
            <span className="text-xs font-medium text-fg-3 leading-snug">
              Monthly Cost Opportunity
            </span>
          </Card>

          <Card
            variant="surface"
            className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
          >
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-fg tabular-nums leading-none">
              40%–45%
            </span>
            <span className="text-xs font-medium text-fg-3 leading-snug">
              Unit-Cost Potential
            </span>
          </Card>
        </section>

        {/* 3. Projects Section (Clean Data / UI Separation) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Projects</h2>

          <div className="flex flex-col gap-3">
            {projects.map((project) => (
              <Card key={project.id} variant="surface" className="gap-3 p-5">
                {/* Title & Tool Logo */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col gap-0.5">
                    <p className="text-base font-semibold text-fg">{project.title}</p>
                    <p className="text-xs text-fg-3">{project.workSummary}</p>
                  </div>
                  <Badge variant="neutral" className="mt-1 sm:mt-0">
                    <project.tool.icon className="size-3.5" />
                    <span>{project.tool.name}</span>
                  </Badge>
                </div>

                {/* Description / Summary */}
                <p className="text-sm text-fg-2">{project.description}</p>

                {/* Key Outcomes / Results as Highlighted Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="text-xs font-medium text-fg-3">Business decision:</span>
                  {project.results.map((item) => (
                    <Badge key={item.label} variant="accent">
                      <span className="font-semibold tabular-nums text-fg">{item.metric}</span>
                      <span className="text-fg-2">{item.label}</span>
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Experience Section (Minimal Timeline with Company & Location Pills) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Experience</h2>

          <div className="flex flex-col">
            {experiences.map((exp, index) => {
              const isLast = index === experiences.length - 1;
              return (
                <div key={exp.id} className="flex gap-3 sm:gap-4">
                  {/* Left Timeline Rail */}
                  <div className="flex flex-col items-center">
                    {exp.isCurrent ? (
                      <span className="size-2.5 rounded-control bg-fg shrink-0 mt-4 ring-4 ring-surface-2" />
                    ) : (
                      <span className="size-2 rounded-control bg-line-strong shrink-0 mt-4" />
                    )}
                    {!isLast && <span className="w-px flex-1 bg-line my-1" />}
                  </div>

                  {/* Right Experience Card */}
                  <Card variant="surface" className="flex-1 gap-3 p-4 mb-3">
                    {/* Role Title & Highlight Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        {exp.company === "GEICO" ? (
                          <a
                            href={exp.logoUrl || "https://www.logo.dev/search/brands/geico.com"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center overflow-hidden rounded-control"
                          >
                            <Image
                              src="/assets/geico.png"
                              alt={`${exp.company} logo`}
                              width={20}
                              height={20}
                              className="size-5 rounded-control object-cover"
                            />
                          </a>
                        ) : exp.logoImage ? (
                          <div className="inline-flex shrink-0 items-center overflow-hidden rounded-control bg-page border border-line">
                            <Image
                              src={exp.logoImage}
                              alt={`${exp.company} logo`}
                              width={20}
                              height={20}
                              className="size-5 rounded-control object-contain"
                            />
                          </div>
                        ) : null}
                        <p className="text-base font-semibold text-fg">
                          {exp.company} | {exp.role}
                        </p>
                      </div>
                      {exp.highlight && (
                        <Badge variant="accent">{exp.highlight}</Badge>
                      )}
                    </div>

                    {/* Metadata Pills: Location with icon, Period with icon */}
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="neutral">
                        <Icon icon={Location} size={12} />
                        <span>{exp.location}</span>
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-fg-3">
                        <Icon icon={Calendar} size={12} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-fg-2">{exp.description}</p>

                    {/* Skill Tags */}
                    {exp.skills && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-control bg-surface-2 px-2 py-0.5 text-xs text-fg-3"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </Card>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Skills Section */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Skills</h2>

          <div className="flex flex-col gap-3">
            {/* Tech Stack & Software */}
            <Card variant="surface" className="gap-2.5 p-4">
              <span className="text-xs font-medium text-fg-3">Data analysis and software</span>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="neutral">
                  <Python className="size-3.5" />
                  <span>Python</span>
                </Badge>
                <Badge variant="neutral">
                  <Snowflake className="size-3.5" />
                  <span>Snowflake</span>
                </Badge>
                <Badge variant="neutral">
                  <Postgresql className="size-3.5" />
                  <span>SQL</span>
                </Badge>
                <Badge variant="neutral">
                  <RLang className="size-3.5" />
                  <span>R</span>
                </Badge>
                <Badge variant="neutral">
                  <Tableau className="size-3.5" />
                  <span>Tableau</span>
                </Badge>
                <Badge variant="neutral">
                  <MicrosoftPowerBi className="size-3.5" />
                  <span>Power BI</span>
                </Badge>
                <Badge variant="neutral">
                  <MicrosoftExcel className="size-3.5" />
                  <span>Excel & VBA</span>
                </Badge>
                <Badge variant="neutral">
                  <MicrosoftPowerpoint className="size-3.5" />
                  <span>PowerPoint</span>
                </Badge>
                <Badge variant="neutral">
                  <GoogleSheets className="size-3.5" />
                  <span>Google Suite</span>
                </Badge>
                <Badge variant="neutral">
                  <Jupyter className="size-3.5" />
                  <span>Jupyter</span>
                </Badge>
                <Badge variant="neutral">
                  <BloombergIcon className="size-3.5" />
                  <span>Bloomberg Terminal</span>
                </Badge>
                <Badge variant="neutral">
                  <StataIcon className="size-3.5" />
                  <span>STATA</span>
                </Badge>
              </div>
            </Card>

            {/* Financial Modeling */}
            <Card variant="surface" className="gap-2.5 p-4">
              <span className="text-xs font-medium text-fg-3">Financial modeling</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Black-Scholes",
                  "Binomial trees",
                  "Real options",
                  "Monte Carlo",
                  "Sensitivity & scenario",
                  "Regression analysis",
                ].map((s) => (
                  <Badge key={s} variant="neutral">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Investment Analysis */}
            <Card variant="surface" className="gap-2.5 p-4">
              <span className="text-xs font-medium text-fg-3">Investment analysis</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Discounted cash flow (DCF)",
                  "Comparable companies",
                  "Precedent transactions",
                  "LBO models",
                  "Capital budgeting",
                ].map((s) => (
                  <Badge key={s} variant="neutral">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Core Strengths */}
            <Card variant="surface" className="gap-2.5 p-4">
              <span className="text-xs font-medium text-fg-3">Core strengths</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Strategic problem-solving",
                  "Attention to detail",
                  "Executive presentation",
                  "Project management",
                  "Cross-functional team leadership",
                ].map((s) => (
                  <Badge key={s} variant="neutral">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* 6. Education Section (Credentials removed from heading) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Education</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* UT Arlington Card with Logo */}
            <Card variant="surface" className="flex flex-col gap-2.5 p-4">
              {/* Header: Logo + Course Name */}
              <div className="flex items-center gap-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-md bg-page p-1 border border-line">
                  <Image
                    src="/assets/uta.jpeg"
                    alt="University of Texas at Arlington logo"
                    width={44}
                    height={44}
                    className="size-full object-contain rounded-sm scale-125"
                  />
                </div>
                <p className="text-sm font-semibold text-fg leading-snug">
                  MS in quantitative finance
                </p>
              </div>

              {/* Chips row spanning full width under the picture */}
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="neutral">
                  <Icon icon={Building} size={12} />
                  <span>UT Arlington</span>
                </Badge>
                <Badge variant="neutral">Master&apos;s</Badge>
                <Badge variant="accent" size="sm">GPA 3.92</Badge>
                <div className="flex items-center gap-1 text-xs text-fg-3">
                  <Icon icon={Calendar} size={12} />
                  <span>Jan 2023 – Aug 2024</span>
                </div>
              </div>

              {/* Description spanning full width */}
              <p className="text-xs text-fg-2">
                Investment banking, portfolio construction, derivatives, risk management.
              </p>
            </Card>

            {/* VNSGU Card with Logo */}
            <Card variant="surface" className="flex flex-col gap-2.5 p-4">
              {/* Header: Logo + Course Name */}
              <div className="flex items-center gap-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-md bg-page p-1 border border-line">
                  <Image
                    src="/assets/vnsgu.png"
                    alt="Veer Narmad South Gujarat University logo"
                    width={44}
                    height={44}
                    className="size-full object-contain rounded-sm"
                  />
                </div>
                <p className="text-sm font-semibold text-fg leading-snug">
                  B.Com in accounting and finance
                </p>
              </div>

              {/* Chips row spanning full width under the picture */}
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="neutral">
                  <Icon icon={Building} size={12} />
                  <span>VNSGU</span>
                </Badge>
                <Badge variant="neutral">Bachelor&apos;s</Badge>
                <div className="flex items-center gap-1 text-xs text-fg-3">
                  <Icon icon={Calendar} size={12} />
                  <span>Jun 2018 – Jul 2021</span>
                </div>
              </div>

              {/* Description spanning full width */}
              <p className="text-xs text-fg-2">
                Advanced statistics, accounting, economics, investment principles.
              </p>
            </Card>
          </div>

          <List variant="grouped" className="mt-2">
            {certificates.map((cert) => (
              <ListItem
                key={cert.id}
                dense
                title={
                  <span className="font-medium text-fg">
                    {cert.title}
                  </span>
                }
                description={`${cert.issuer} • ${cert.date}`}
                trailing={
                  cert.badge ? <Badge variant="neutral">{cert.badge}</Badge> : undefined
                }
              />
            ))}
          </List>
        </section>

        <Separator />

        {/* 7. Contact Section */}
        <section id="contact" className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Contact</h2>
          <p className="text-sm text-fg-2">
            Open to corporate FP&A leadership, strategic finance advisory, and quantitative modeling
            discussions.
          </p>

          <Card variant="surface" className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-fg">{PROFILE.name}</span>
              <span className="text-xs text-fg-3">{PROFILE.email}</span>
            </div>

            <div className="flex items-center gap-2">
              <CopyButton value={PROFILE.email} variant="secondary" size="md" />
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex"
              >
                <Button variant="secondary" size="md">
                  <LinkedIn className="size-4" />
                  LinkedIn
                </Button>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex">
                <Button variant="solid" size="md">
                  Send email
                </Button>
              </a>
            </div>
          </Card>
        </section>
      </motion.main>

      {/* Footer */}
      <footer className="border-t border-line py-8 text-center text-xs text-fg-3">
        {PROFILE.name} • {PROFILE.location} • 2026
      </footer>
    </div>
  );
}
