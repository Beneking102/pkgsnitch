import type { Severity, State } from "@/lib/watch";

export const SEVERITY: Record<Severity, { label: string; dot: string; text: string }> = {
  critical: { label: "Critical", dot: "bg-critical", text: "text-critical" },
  high: { label: "High", dot: "bg-high", text: "text-high" },
  medium: { label: "Medium", dot: "bg-torch", text: "text-torch" },
  low: { label: "Low", dot: "bg-low", text: "text-low" },
  info: { label: "Info", dot: "bg-soft", text: "text-soft" },
};

export const STATE_COLOR: Record<State, { dot: string; text: string; bar: string }> = {
  look: { dot: "bg-critical", text: "text-critical", bar: "fill-critical" },
  new: { dot: "bg-torch", text: "text-torch", bar: "fill-torch" },
  unknown: { dot: "bg-soft", text: "text-soft", bar: "fill-soft" },
  minor: { dot: "bg-low", text: "text-low", bar: "fill-low" },
  quiet: { dot: "bg-quiet", text: "text-soft", bar: "fill-quiet" },
};
