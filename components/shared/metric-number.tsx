"use client";

import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/lime/utils";

interface MetricNumberProps {
  value: number;
  startFrom?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/** Animated tabular numeric display using @number-flow/react. */
export function MetricNumber({
  value,
  startFrom,
  prefix,
  suffix,
  className,
}: MetricNumberProps) {
  const [displayValue, setDisplayValue] = useState(
    startFrom !== undefined ? startFrom : value,
  );

  useEffect(() => {
    if (startFrom === undefined) return;
    const rafId = window.requestAnimationFrame(() => {
      setDisplayValue(value);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [value, startFrom]);

  return (
    <span className={cn("inline-flex items-baseline tabular-nums", className)}>
      {prefix && <span>{prefix}</span>}
      <NumberFlow value={startFrom !== undefined ? displayValue : value} />
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export { NumberFlowGroup };
