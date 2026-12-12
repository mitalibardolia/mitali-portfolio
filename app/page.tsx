"use client";

import Image from "next/image";
import Link from "next/link";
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
import {
  Icon,
  ArrowRight,
  Building,
  Location,
  Calendar,
  Document,
  DocumentPdf,
  Download,
} from "@/components/lime/icon";
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  RECOMMENDATION_LETTER,
  RESUME_DOCUMENT,
  RESUME_SUMMARY,
} from "@/lib/data/documents";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { CompanyMark } from "@/components/documents/company-mark";
import { MetricNumber, NumberFlowGroup } from "@/components/shared/metric-number";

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
    <>
      {/* Main Content Area */}
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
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

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in touch
            </Button>
            <Button
              nativeButton={false}
              variant="secondary"
              size="md"
              render={<Link href="/resume" />}
            >
              <Icon icon={DocumentPdf} size={16} />
              <span>Resume</span>
            </Button>
            <Button
              nativeButton={false}
              variant="secondary"
              size="md"
              render={
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <LinkedIn className="size-4" />
              <span>LinkedIn</span>
            </Button>
          </div>
        </section>

        {/* 2. Key Metrics Row */}
        <NumberFlowGroup>
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card
              variant="surface"
              className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
            >
              <MetricNumber
                startFrom={0}
                value={10}
                prefix="$"
                suffix="M+"
                className="text-lg sm:text-xl font-semibold tracking-tight text-fg leading-none"
              />
              <span className="text-xs font-medium text-fg-3 leading-snug">
                Growth Modeled
              </span>
            </Card>

            <Card
              variant="surface"
              className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
            >
              <span className="inline-flex items-baseline text-lg sm:text-xl font-semibold tracking-tight text-fg tabular-nums leading-none">
                <MetricNumber startFrom={0} value={5} prefix="$" suffix="M" />
                <span>–</span>
                <MetricNumber startFrom={0} value={10} prefix="$" suffix="M" />
              </span>
              <span className="text-xs font-medium text-fg-3 leading-snug">
                Capital Assessed
              </span>
            </Card>

            <Card
              variant="surface"
              className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
            >
              <MetricNumber
                startFrom={0}
                value={200}
                prefix="$"
                suffix="K+"
                className="text-lg sm:text-xl font-semibold tracking-tight text-fg leading-none"
              />
              <span className="text-xs font-medium text-fg-3 leading-snug">
                Monthly Cost Opportunity
              </span>
            </Card>

            <Card
              variant="surface"
              className="flex h-full min-h-24 flex-col justify-between gap-2 p-3.5 sm:p-4 border border-line"
            >
              <span className="inline-flex items-baseline text-lg sm:text-xl font-semibold tracking-tight text-fg tabular-nums leading-none">
                <MetricNumber startFrom={0} value={40} suffix="%" />
                <span>–</span>
                <MetricNumber startFrom={0} value={45} suffix="%" />
              </span>
              <span className="text-xs font-medium text-fg-3 leading-snug">
                Unit-Cost Potential
              </span>
            </Card>
          </section>
        </NumberFlowGroup>

        {/* 3. Projects Section (Clean Data / UI Separation) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Projects</h2>

          <div className="flex flex-col gap-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* 4. Experience Section (Minimal Timeline with Company & Location Pills) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Experience</h2>

          <div className="flex flex-col">
            {EXPERIENCES.map((exp, index) => {
              const isLast = index === EXPERIENCES.length - 1;
              const linkedProjects = (exp.relatedProjectSlugs ?? [])
                .map((slug) => projects.find((p) => p.slug === slug))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));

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
                        <CompanyMark
                          company={exp.company}
                          logoImage={exp.logoImage}
                          logoUrl={exp.logoUrl}
                        />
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
                    <p className="text-sm text-fg-2">{exp.summary}</p>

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

                    {/* Connected Case Studies & Endorsement */}
                    {(linkedProjects.length > 0 || exp.isCurrent) && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {linkedProjects.map((project) => (
                          <Button
                            key={project.slug}
                            nativeButton={false}
                            variant="outline"
                            size="sm"
                            render={<Link href={`/projects/${project.slug}`} />}
                          >
                            <span>{project.title}</span>
                            <Icon icon={ArrowRight} size={16} />
                          </Button>
                        ))}
                        {exp.isCurrent && (
                          <Button
                            nativeButton={false}
                            variant="outline"
                            size="sm"
                            render={<Link href="/recommendation" />}
                          >
                            <Icon icon={Document} size={16} />
                            <span>GEICO recommendation</span>
                          </Button>
                        )}
                      </div>
                    )}
                  </Card>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Recommendation Section */}
        <section id="recommendation" className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Recommendation</h2>

          <Card variant="surface" className="gap-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Image
                src="/assets/geico.svg"
                alt="GEICO"
                width={94}
                height={16}
                className="h-4 w-auto"
              />
              <Badge variant="neutral">{RECOMMENDATION_LETTER.date}</Badge>
            </div>

            <p className="text-sm leading-normal text-fg">
              &ldquo;{RECOMMENDATION_LETTER.highlightQuote}&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-fg">
                  {RECOMMENDATION_LETTER.author.name}
                </span>
                <span className="text-xs text-fg-3">
                  {RECOMMENDATION_LETTER.author.title} | {RECOMMENDATION_LETTER.author.company}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  nativeButton={false}
                  variant="outline"
                  size="sm"
                  render={
                    <a
                      href={RECOMMENDATION_LETTER.pdfUrl}
                      download={RECOMMENDATION_LETTER.pdfFilename}
                    />
                  }
                >
                  <Icon icon={Download} size={16} />
                  <span>Download PDF</span>
                </Button>

                <Button
                  nativeButton={false}
                  variant="secondary"
                  size="sm"
                  render={<Link href="/recommendation" />}
                >
                  <span>Read full letter</span>
                  <Icon icon={ArrowRight} size={16} />
                </Button>
              </div>
            </div>
          </Card>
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
            {EDUCATION.map((edu) => (
              <Card key={edu.id} variant="surface" className="flex flex-col gap-2.5 p-4">
                <div className="flex items-center gap-3">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-md border border-line bg-page p-1">
                    <Image
                      src={edu.logo}
                      alt={edu.logoAlt}
                      width={44}
                      height={44}
                      className="size-full rounded-sm object-contain"
                    />
                  </div>
                  <p className="text-sm font-semibold leading-snug text-fg">
                    {edu.shortDegree}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="neutral">
                    <Icon icon={Building} size={12} />
                    <span>{edu.shortInstitution}</span>
                  </Badge>
                  <Badge variant="neutral">{edu.levelLabel}</Badge>
                  {edu.gpa && (
                    <Badge variant="accent" size="sm">
                      {edu.gpa}
                    </Badge>
                  )}
                  <div className="flex items-center gap-1 text-xs text-fg-3">
                    <Icon icon={Calendar} size={12} />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <p className="text-xs text-fg-2">{edu.shortCoursework}</p>
              </Card>
            ))}
          </div>

          <List variant="grouped" className="mt-2">
            {CERTIFICATES.map((cert) => (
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

        {/* 7. Resume Section (matches Recommendation preview card UI) */}
        <section id="resume" className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Resume</h2>

          <Card variant="surface" className="gap-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-fg">
                <Icon icon={DocumentPdf} size={16} />
                <span>{RESUME_DOCUMENT.title}</span>
              </div>
              <Badge variant="neutral">{RESUME_DOCUMENT.updatedLabel}</Badge>
            </div>

            <p className="text-sm leading-normal text-fg">{RESUME_SUMMARY}</p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-fg">
                  {PROFILE.name}
                </span>
                <span className="text-xs text-fg-3">
                  {PROFILE.roleTitle} | MS Quantitative Finance (3.92 GPA)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  nativeButton={false}
                  variant="outline"
                  size="sm"
                  render={
                    <a
                      href={RESUME_DOCUMENT.pdfUrl}
                      download={RESUME_DOCUMENT.pdfFilename}
                    />
                  }
                >
                  <Icon icon={Download} size={16} />
                  <span>Download PDF</span>
                </Button>

                <Button
                  nativeButton={false}
                  variant="secondary"
                  size="sm"
                  render={<Link href="/resume" />}
                >
                  <span>View full resume</span>
                  <Icon icon={ArrowRight} size={16} />
                </Button>
              </div>
            </div>
          </Card>
        </section>

        <Separator />

        {/* 8. Contact Section */}
        <section id="contact" className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-fg">Contact</h2>
          <p className="text-sm text-fg-2">
            Get in touch to discuss building dynamic financial models, automated reporting pipelines, and margin-expansion strategies.
          </p>

          <Card variant="surface" className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-fg">{PROFILE.name}</span>
              <span className="text-xs text-fg-3">{PROFILE.email}</span>
            </div>

            <div className="flex items-center gap-2">
              <CopyButton value={PROFILE.email} variant="secondary" size="md" />
              <Button
                nativeButton={false}
                variant="secondary"
                size="md"
                render={
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <LinkedIn className="size-4" />
                <span>LinkedIn</span>
              </Button>
              <Button
                nativeButton={false}
                variant="solid"
                size="md"
                render={<a href={`mailto:${PROFILE.email}`} />}
              >
                Send email
              </Button>
            </div>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line py-8 text-center text-xs text-fg-3">
        {PROFILE.name} • {PROFILE.location} • 2026
      </footer>
    </>
  );
}
