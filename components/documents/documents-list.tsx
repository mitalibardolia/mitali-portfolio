import {
  Document,
  DocumentPdf,
} from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { List, ListIcon, ListItem } from "@/components/lime/ui/list";
import { RECOMMENDATION_LETTER, RESUME_DOCUMENT } from "@/lib/data/documents";

interface DocumentsListProps {
  exclude?: "resume" | "recommendation";
  includePortfolio?: boolean;
}

export function DocumentsList({
  exclude,
  includePortfolio = false,
}: DocumentsListProps) {
  return (
    <List variant="grouped">
      {exclude !== "resume" && (
        <ListItem
          href="/resume"
          leading={<ListIcon icon={DocumentPdf} tone="accent" />}
          title={RESUME_DOCUMENT.title}
          description={RESUME_DOCUMENT.subtitle}
          trailing={<Badge variant="neutral">{RESUME_DOCUMENT.updatedLabel}</Badge>}
        />
      )}

      {exclude !== "recommendation" && (
        <ListItem
          href="/recommendation"
          leading={<ListIcon icon={Document} tone="neutral" />}
          title="GEICO recommendation letter"
          description={`${RECOMMENDATION_LETTER.author.name}, ${RECOMMENDATION_LETTER.author.title} (${RECOMMENDATION_LETTER.date})`}
          trailing={<Badge variant="neutral">GEICO</Badge>}
        />
      )}

      {includePortfolio && (
        <ListItem
          href="/"
          leading={<ListIcon icon={Document} tone="neutral" />}
          title="Portfolio overview"
          description="Key metrics, slide deck case studies, skills, and contact details"
        />
      )}
    </List>
  );
}
