"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { StickySubHeader } from "@/components/layout/sticky-sub-header";
import { DocumentsList } from "@/components/documents/documents-list";
import {
  DocumentPdf,
  Download,
  Icon,
  Launch,
} from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { List, ListItem } from "@/components/lime/ui/list";
import { Separator } from "@/components/lime/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/lime/ui/tabs";
import { RECOMMENDATION_LETTER } from "@/lib/data/documents";
import { projects } from "@/lib/data/projects";

export function RecommendationView() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const relatedProjects = projects.filter((p) =>
    (RECOMMENDATION_LETTER.relatedProjectSlugs as readonly string[]).includes(p.slug),
  );

  return (
    <>
      <StickySubHeader
        title="GEICO recommendation letter"
        titleRef={titleRef}
        trailing={<Badge variant="neutral">{RECOMMENDATION_LETTER.date}</Badge>}
      />

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
        {/* Header & Document Actions */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">GEICO</Badge>
            <Badge variant="neutral">{RECOMMENDATION_LETTER.author.title}</Badge>
            <Badge variant="neutral">{RECOMMENDATION_LETTER.date}</Badge>
          </div>

          <div className="flex flex-col gap-1">
            <h1
              ref={titleRef}
              className="text-xl font-semibold tracking-tight text-fg sm:text-2xl"
            >
              Recommendation letter from GEICO
            </h1>
            <p className="text-base text-fg-2">
              Written by {RECOMMENDATION_LETTER.author.name} ({RECOMMENDATION_LETTER.author.title}) endorsing Mitali Bardolia across 2.5 years in finance and FP&amp;A.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              nativeButton={false}
              variant="primary"
              size="md"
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
              size="md"
              render={
                <a
                  href={RECOMMENDATION_LETTER.pdfUrl}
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
              render={<Link href="/resume" />}
            >
              <Icon icon={DocumentPdf} size={16} />
              <span>View resume</span>
            </Button>
          </div>
        </section>

        <Tabs defaultValue="letter">
          <TabsList>
            <TabsTrigger value="letter">Formatted letter</TabsTrigger>
            <TabsTrigger value="pdf">PDF preview</TabsTrigger>
          </TabsList>

          <TabsContent value="letter" className="flex flex-col gap-8 pt-2">
            {/* Official Letter Sheet */}
            <Card variant="raised" className="gap-6 border border-line p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Image
                  src="/assets/geico.svg"
                  alt="GEICO"
                  width={94}
                  height={16}
                  className="h-5 w-auto"
                />
                <span className="text-sm font-medium text-fg-3 tabular-nums">
                  Date: {RECOMMENDATION_LETTER.date}
                </span>
              </div>

              <Separator />

              <div className="flex flex-col gap-4 text-sm leading-normal text-fg-2 sm:text-base">
                <p className="font-medium text-fg">{RECOMMENDATION_LETTER.salutation}</p>

                {RECOMMENDATION_LETTER.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <Separator />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-fg">{RECOMMENDATION_LETTER.closing}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Image
                      src="/assets/geico.svg"
                      alt="GEICO"
                      width={94}
                      height={16}
                      className="h-4 w-auto"
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-fg">
                        {RECOMMENDATION_LETTER.author.name}
                      </span>
                      <span className="text-sm text-fg-2">
                        {RECOMMENDATION_LETTER.author.title}
                      </span>
                      <span className="text-xs text-fg-3">
                        {RECOMMENDATION_LETTER.author.email}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <CopyButton
                    value={RECOMMENDATION_LETTER.author.email}
                    variant="secondary"
                    size="sm"
                  />
                  <Button
                    nativeButton={false}
                    variant="secondary"
                    size="sm"
                    render={<a href={`mailto:${RECOMMENDATION_LETTER.author.email}`} />}
                  >
                    Email reference
                  </Button>
                </div>
              </div>
            </Card>

            {/* Related Work at GEICO */}
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-fg">Related work at GEICO</h2>
              <List variant="grouped">
                {relatedProjects.map((project) => (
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
              <DocumentsList exclude="recommendation" includePortfolio />
            </section>
          </TabsContent>

          <TabsContent value="pdf" className="flex flex-col gap-3 pt-2">
            <Card variant="surface" className="gap-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-fg">
                  {RECOMMENDATION_LETTER.pdfFilename}
                </p>
                <Button
                  nativeButton={false}
                  variant="secondary"
                  size="sm"
                  render={
                    <a
                      href={RECOMMENDATION_LETTER.pdfUrl}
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
                data={RECOMMENDATION_LETTER.pdfUrl}
                type="application/pdf"
                aria-label="GEICO recommendation letter PDF"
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
                        href={RECOMMENDATION_LETTER.pdfUrl}
                        download={RECOMMENDATION_LETTER.pdfFilename}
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
