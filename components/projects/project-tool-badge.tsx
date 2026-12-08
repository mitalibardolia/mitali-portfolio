import Python from "@thesvg/react/python";
import Snowflake from "@thesvg/react/snowflake";
import RLang from "@thesvg/react/r-lang";
import MicrosoftExcel from "@thesvg/react/microsoft-excel";
import MicrosoftPowerpoint from "@thesvg/react/microsoft-powerpoint";
import { Badge } from "@/components/lime/ui/badge";
import type { ProjectToolKey } from "@/lib/data/projects";

const TOOL_ICONS: Record<ProjectToolKey, React.ComponentType<{ className?: string }>> = {
  powerpoint: MicrosoftPowerpoint,
  r: RLang,
  python: Python,
  snowflake: Snowflake,
  excel: MicrosoftExcel,
};

const TOOL_LABELS: Record<ProjectToolKey, string> = {
  powerpoint: "PowerPoint",
  r: "R",
  python: "Python",
  snowflake: "Snowflake",
  excel: "Excel",
};

interface ProjectToolBadgeProps {
  toolKey: ProjectToolKey;
  label?: string;
  className?: string;
}

export function ProjectToolBadge({ toolKey, label, className }: ProjectToolBadgeProps) {
  const ToolIcon = TOOL_ICONS[toolKey];
  return (
    <Badge variant="neutral" className={className}>
      <ToolIcon className="size-3.5" />
      <span>{label ?? TOOL_LABELS[toolKey]}</span>
    </Badge>
  );
}
