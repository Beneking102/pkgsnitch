import { SEVERITY } from "@/components/severity";
import type { Finding } from "@/lib/watch";

/** One finding per line. Opening it shows what exactly was recorded. */
export function FindingList({ findings, name }: { findings: Finding[]; name: string }) {
  return (
    <ul>
      {findings.map((finding) => (
        <li key={finding.title + finding.target}>
          <details name={name} className="group rounded-xl open:bg-raised/70">
            <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[0.625rem_1fr] items-baseline gap-x-3.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-raised/70 sm:grid-cols-[0.625rem_10rem_1fr] [&::-webkit-details-marker]:hidden">
              <span className={`size-2.5 rounded-full ${SEVERITY[finding.severity].dot}`}><span className="sr-only">{SEVERITY[finding.severity].label}: </span></span>
              <span className="font-medium">{finding.title}</span>
              <span className="font-mono text-[0.8125rem] leading-6 wrap-anywhere text-soft group-open:text-text max-sm:col-start-2">{finding.target}</span>
            </summary>
            <div className="space-y-2 px-3 pt-1 pb-4 pl-9 text-[0.9375rem] leading-relaxed">
              <p>
                <span className={SEVERITY[finding.severity].text}>{SEVERITY[finding.severity].label}</span>
                {finding.why && <>: {finding.why}</>}
              </p>
              {finding.actor && <p className="text-soft">Done by <span className="font-mono text-[0.8125rem] break-words">{finding.actor}</span></p>}
              {finding.evidence && <p className="font-mono text-[0.75rem] leading-relaxed wrap-anywhere text-soft">{finding.evidence}</p>}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
