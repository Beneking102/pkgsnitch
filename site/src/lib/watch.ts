export type Severity = "critical" | "high" | "medium" | "low" | "info";
export type State = "look" | "new" | "minor" | "quiet" | "unknown";

export interface Finding {
  severity: Severity;
  phase: string;
  title: string;
  target: string;
  why?: string;
  actor?: string;
  evidence?: string;
}

export interface WatchedPackage {
  name: string;
  registry: "npm" | "PyPI";
  from: string;
  to: string;
  state: State;
  /** System calls recorded while the new version was installed and loaded */
  calls: number;
  findings: Finding[];
  /** Why there is no result */
  reason?: string;
}

export interface Week {
  date: string;
  packages: WatchedPackage[];
}

interface RawFinding extends Omit<Finding, "phase"> {
  phase: string | null;
  change: string;
}

interface RawOutcome {
  ecosystem: string;
  name: string;
  from: string;
  to: string;
  advice: string;
  reason?: string;
  error?: string | null;
  report?: { verdict: Severity; findings: RawFinding[]; phases: Array<{ syscalls: number }> } | null;
}

export const STATES: Record<State, { label: string; order: number }> = {
  look: { label: "Needs a look", order: 0 },
  new: { label: "New behavior", order: 1 },
  unknown: { label: "Incomplete", order: 2 },
  minor: { label: "Minor change", order: 3 },
  quiet: { label: "Nothing new", order: 4 },
};

function stateOf({ error, advice, report }: RawOutcome): State {
  if (error || !report || advice === "unknown") return "unknown";
  const states: Record<Severity, State> = { critical: "look", high: "look", medium: "new", low: "minor", info: "quiet" };
  return states[report.verdict];
}

/** Shows only what the newer version adds. Everything else stays in the raw data. */
export function summarize({ outcomes }: { outcomes: RawOutcome[] }, date: string): Week {
  const packages = outcomes.map((outcome): WatchedPackage => {
    const state = stateOf(outcome);
    const findings = (outcome.report?.findings ?? [])
      .filter(({ change, severity }) => change !== "removed" && severity !== "info")
      .map(({ severity, phase, title, target, why, actor, evidence }) => ({
        severity, phase: phase ?? "manifest", title, target, ...(why && { why }), ...(actor && { actor }), ...(evidence && { evidence }),
      }));
    const reason = state === "unknown" ? (outcome.error ?? outcome.reason ?? "The run did not finish") : undefined;
    return {
      name: outcome.name,
      registry: outcome.ecosystem === "pypi" ? "PyPI" : "npm",
      from: outcome.from,
      to: outcome.to,
      state,
      calls: (outcome.report?.phases ?? []).reduce((sum, { syscalls }) => sum + syscalls, 0),
      findings: state === "unknown" ? [] : findings,
      ...(reason && { reason }),
    };
  });
  return { date, packages: packages.sort((a, b) => STATES[a.state].order - STATES[b.state].order || a.name.localeCompare(b.name, "en")) };
}

export const packageUrl = ({ registry, name, to }: WatchedPackage) =>
  registry === "npm" ? `https://www.npmjs.com/package/${name}/v/${to}` : `https://pypi.org/project/${name}/${to}/`;

export const longDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
