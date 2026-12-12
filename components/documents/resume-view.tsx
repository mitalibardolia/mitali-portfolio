"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import LinkedIn from "@thesvg/react/linkedin";
import { StickySubHeader } from "@/components/layout/sticky-sub-header";
import { CompanyMark } from "@/components/documents/company-mark";
import { DocumentsList } from "@/components/documents/documents-list";
import {
  ArrowRight,
  Building,
  Calendar,
  Document,
  Download,
  Icon,
  Launch,
  Location,
} from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { List, ListItem } from "@/components/lime/ui/list";
import { Separator } from "@/components/lime/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/lime/ui/tabs";
import { ProjectToolBadge } from "@/components/projects/project-tool-badge";
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  RESUME_DOCUMENT,
  RESUME_SKILL_CATEGORIES,
  RESUME_SUMMARY,
} from "@/lib/data/documents";
import { projects } from "@/lib/data/projects";

const RESUME_PROJECT_SLUGS = new Set([
  "portfolio-optimization",
  "banking-risk-stress-test",
  "land-allocation-dcf",
]);

export function ResumeView() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const resumeProjects = projects.filter((p) => RESUME_PROJECT_SLUGS.has(p.slug));

  return (
    <>
      <StickySubHeader
        title={`${PROFILE.name} | Resume`}
        titleRef={titleRef}
        trailing={<Badge variant="neutral">{RESUME_DOCUMENT.updatedLabel}</Badge>}
      />

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
        {/* Header & Document Actions */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">GEICO</Badge>
            <Badge variant="neutral">MS Quantitative Finance (3.92 GPA)</Badge>
            <Badge variant="neutral">{RESUME_DOCUMENT.updatedLabel}</Badge>
          </div>

          <div className="flex flex-col gap-1">
            <h1
              ref={titleRef}
              className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
            >
              Resume for {PROFILE.name}
            </h1>
            <p className="text-base text-fg-2">
              {PROFILE.roleTitle} based in {PROFILE.location}, covering GEICO FP&amp;A, quantitative modeling, education, and certifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              nativeButton={false}
              variant="primary"
              size="md"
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
              size="md"
              render={
                <a
                  href={RESUME_DOCUMENT.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Icon icon={Launch} size={16} />
              <span>Open PDF</span>
            </Button>

            <Button
              nativeButton={false}
              variant="outline"
              size="md"
              render={<Link href="/recommendation" />}
            >
              <Icon icon={Document} size={16} />
              <span>View recommendation</span>
            </Button>
          </div>
        </section>

        <Tabs defaultValue="resume">
          <TabsList>
            <TabsTrigger value="resume">Formatted resume</TabsTrigger>
            <TabsTrigger value="pdf">PDF preview</TabsTrigger>
          </TabsList>

          <TabsContent value="resume" className="flex flex-col gap-8 pt-2">
            {/* Official Resume Sheet (matches Recommendation Letter Card layout) */}
            <Card variant="raised" className="gap-6 border border-line p-6 sm:p-10">
              {/* Document Header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-lg font-semibold tracking-tight text-fg">
                    {PROFILE.name}
                  </span>
                  <span className="text-sm text-fg-2">
                    {PROFILE.roleTitle} | {PROFILE.location}
                  </span>
                  <span className="text-xs text-fg-3">{PROFILE.email}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <CopyButton value={PROFILE.email} variant="secondary" size="sm" />
                  <Button
                    nativeButton={false}
                    variant="secondary"
                    size="sm"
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
              </div>

              <Separator />

              {/* Professional Summary */}
              <div className="flex flex-col gap-2">
                <h2 className="text-lg font-semibold text-fg">Professional summary</h2>
                <p className="text-sm leading-normal text-fg-2">{RESUME_SUMMARY}</p>
              </div>

              <Separator />

              {/* Skills */}
              <div className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold text-fg">Skills</h2>
                <div className="flex flex-col gap-3">
                  {RESUME_SKILL_CATEGORIES.map((category) => (
                    <div key={category.id} className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-fg">{category.label}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {category.items.map((item) => (
                          <Badge key={item} variant="neutral">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Work Experience */}
              <div className="flex flex-col gap-5">
                <h2 className="text-lg font-semibold text-fg">Work experience</h2>

                <div className="flex flex-col gap-6">
                  {EXPERIENCES.map((exp, index) => {
                    const linkedProjects = (exp.relatedProjectSlugs ?? [])
                      .map((slug) => projects.find((p) => p.slug === slug))
                      .filter((p): p is NonNullable<typeof p> => Boolean(p));

                    return (
                      <div key={exp.id} className="flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 flex-1 items-start gap-2">
                            <span className="mt-0.5 shrink-0">
                              <CompanyMark
                                company={exp.company}
                                logoImage={exp.logoImage}
                                logoUrl={exp.logoUrl}
                              />
                            </span>
                            <p className="text-base font-semibold leading-snug text-fg">
                              {exp.resumeRole} | {exp.company}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1 pt-0.5 text-xs whitespace-nowrap text-fg-3">
                            <Icon icon={Calendar} size={12} />
                            <span>{exp.resumePeriod}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="neutral">
                            <Icon icon={Location} size={12} />
                            <span>{exp.location}</span>
                          </Badge>
                          {exp.highlight && (
                            <Badge variant="accent">{exp.highlight}</Badge>
                          )}
                        </div>

                        <ul className="flex flex-col gap-2 text-sm leading-normal text-fg-2">
                          {exp.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span className="mt-2 size-1.5 shrink-0 rounded-control bg-fg-3" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {(linkedProjects.length > 0 || exp.hasRecommendation) && (
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            {linkedProjects.map((project) => (
                              <Button
                                key={project.slug}
                                nativeButton={false}
                                variant="secondary"
                                size="sm"
                                render={<Link href={`/projects/${project.slug}`} />}
                              >
                                <span>{project.title}</span>
                                <Icon icon={ArrowRight} size={16} />
                              </Button>
                            ))}
                            {exp.hasRecommendation && (
                              <Button
                                nativeButton={false}
                                variant="outline"
                                size="sm"
                                render={<Link href="/recommendation" />}
                              >
                                <Icon icon={Document} size={16} />
                                <span>GEICO recommendation letter</span>
                              </Button>
                            )}
                          </div>
                        )}

                        {index < EXPERIENCES.length - 1 && <Separator className="mt-2" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <Separator />

              {/* Education */}
              <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold text-fg">Education</h2>

                <div className="flex flex-col gap-4">
                  {EDUCATION.map((edu, index) => (
                    <div key={edu.id} className="flex flex-col gap-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="relative size-9 shrink-0 overflow-hidden rounded-sm border border-line bg-page p-0.5">
                            <Image
                              src={edu.logo}
                              alt={edu.logoAlt}
                              width={36}
                              height={36}
                              className="size-full rounded-sm object-contain"
                            />
                          </div>
                          <p className="text-base font-semibold leading-snug text-fg">{edu.degree}</p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1 pt-1 text-xs whitespace-nowrap text-fg-3">
                          <Icon icon={Calendar} size={12} />
                          <span>{edu.period}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="neutral">
                          <Icon icon={Building} size={12} />
                          <span>
                            {edu.institution}, {edu.location}
                          </span>
                        </Badge>
                        {edu.gpa && (
                          <Badge variant="accent" size="sm">
                            {edu.gpa}
                          </Badge>
                        )}
                      </div>

                      <p className="text-sm text-fg-2">{edu.fullCoursework}</p>

                      {index < EDUCATION.length - 1 && <Separator className="mt-1" />}
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Projects */}
              <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold text-fg">Projects</h2>

                <div className="flex flex-col gap-4">
                  {resumeProjects.map((project, index) => (
                    <div key={project.id} className="flex flex-col gap-3">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="text-base font-semibold leading-snug text-fg hover:text-fg-2"
                          >
                            {project.title}
                          </Link>
                          <p className="text-xs text-fg-3">{project.workSummary}</p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <ProjectToolBadge
                            toolKey={project.toolKey}
                            label={project.toolName}
                          />
                          <Badge variant="neutral">{project.period}</Badge>
                        </div>
                      </div>

                      <p className="text-sm leading-normal text-fg-2">
                        {project.description}
                      </p>

                      <div className="flex items-end justify-between gap-3 pt-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-fg-3">
                            Business decision:
                          </span>
                          {project.results.map((item) => (
                            <Badge key={item.label} variant="accent">
                              <span className="font-semibold tabular-nums text-fg">
                                {item.metric}
                              </span>
                              <span className="text-fg-2">{item.label}</span>
                            </Badge>
                          ))}
                        </div>

                        <Button
                          nativeButton={false}
                          variant="secondary"
                          size="icon"
                          aria-label={project.ctaLabel}
                          render={<Link href={`/projects/${project.slug}`} />}
                        >
                          <Icon icon={ArrowRight} size={20} />
                        </Button>
                      </div>

                      {index < resumeProjects.length - 1 && <Separator className="mt-1" />}
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Certifications */}
              <div className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold text-fg">Certifications</h2>
                <div className="flex flex-col gap-2.5">
                  {CERTIFICATES.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span className="font-medium text-fg">{cert.title}</span>
                        <span className="text-fg-3">| {cert.issuer}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {cert.badge && <Badge variant="neutral">{cert.badge}</Badge>}
                        <span className="text-xs font-medium whitespace-nowrap text-fg-3 tabular-nums">
                          {cert.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Related Work & Case Studies */}
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-fg">Featured case studies</h2>
              <List variant="grouped">
                {projects.slice(0, 3).map((project) => (
                  <ListItem
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    title={project.title}
                    description={project.workSummary}
                    trailing={<Badge variant="neutral">{project.period}</Badge>}
                  />
                ))}
              </List>
            </section>

            <Separator />

            {/* Connected Documents */}
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-fg">Connected documents</h2>
              <DocumentsList exclude="resume" includePortfolio />
            </section>
          </TabsContent>

          <TabsContent value="pdf" className="flex flex-col gap-3 pt-2">
            <Card variant="surface" className="gap-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-fg">
                  {RESUME_DOCUMENT.pdfFilename}
                </p>
                <Button
                  nativeButton={false}
                  variant="secondary"
                  size="sm"
                  render={
                    <a
                      href={RESUME_DOCUMENT.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <Icon icon={Launch} size={16} />
                  <span>Open in new tab</span>
                </Button>
              </div>
              <object
                data={RESUME_DOCUMENT.pdfUrl}
                type="application/pdf"
                aria-label="Mitali Bardolia resume PDF"
                className="h-dvh w-full rounded-field border border-line bg-page"
              >
                <div className="flex flex-col items-start gap-3 p-6">
                  <p className="text-sm text-fg-2">
                    Inline PDF preview is unavailable in this browser. You can open or download the PDF directly.
                  </p>
                  <Button
                    nativeButton={false}
                    variant="secondary"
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
                </div>
              </object>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
