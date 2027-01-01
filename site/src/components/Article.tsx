import type { ReactNode } from "react";
import { FindingList } from "@/components/FindingList";
import { SEVERITY } from "@/components/severity";
import type { Finding, Severity } from "@/lib/watch";

/** One chapter: heading on the left, text on the right. */
export function Part({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="grid grid-cols-1 gap-x-14 gap-y-5 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">{children}</div>
    </section>
  );
}

/** A name or command inside a sentence. It never breaks at a hyphen. */
export function Name({ children }: { children: string }) {
  return <code className="font-mono text-[0.88em] whitespace-nowrap">{children}</code>;
}

export function Code({ label, children }: { label: string; children: string }) {
  return (
    <pre tabIndex={0} aria-label={label} className="overflow-x-auto rounded-2xl bg-raised/80 p-4 font-mono text-[0.8125rem] leading-7 sm:px-5">
      <code>{children}</code>
    </pre>
  );
}

export interface Moment {
  time: string;
  text: ReactNode;
  /** The manipulated versions could be installed from here on. */
  live?: boolean;
}

/** The line beside the entries glows while the manipulated versions were online. */
export function Timeline({ moments }: { moments: Moment[] }) {
  return (
    <ol className="pt-3">
      {moments.map(({ time, text, live }) => (
        <li key={time} className="group grid grid-cols-[1.25rem_1fr] gap-x-4 sm:grid-cols-[1.25rem_8.5rem_1fr]">
          <span aria-hidden="true" className="relative row-span-2 flex justify-center sm:row-span-1">
            <span className={`absolute top-3 -bottom-3 w-1 rounded-full group-last:hidden ${live ? "timeline-live" : "bg-line/70"}`} />
            <span className={`relative mt-2 size-3 rounded-full ${live ? "bg-critical" : "bg-quiet"}`} />
          </span>
          <time className="font-mono text-[0.8125rem] leading-7 text-soft">{time}</time>
          <p className="pb-6 text-base leading-7 max-sm:col-start-2">{text}</p>
        </li>
      ))}
    </ol>
  );
}

/** What stands in the script, and what it turns into when it runs. */
export function Disguise({ hidden, plain, text }: { hidden: string; plain: string; text: { hidden: string; plain: string } }) {
  return (
    <dl className="rounded-2xl bg-raised/80 p-4 sm:p-5">
      {[[text.hidden, hidden, "text-soft"], [text.plain, plain, "text-text"]].map(([label, value, color]) => (
        <div key={label} className="not-first:mt-4">
          <dt className="text-[0.9375rem] text-torch">{label}</dt>
          <dd className={`mt-1 font-mono text-[0.8125rem] leading-6 wrap-anywhere ${color}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The folder of the dependency before and after its script ran. */
export function Folders({ sides }: { sides: Array<{ title: string; files: Array<{ name: string; note?: string; gone?: boolean }> }> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {sides.map(({ title, files }) => (
        <div key={title} className="rounded-2xl bg-raised/80 p-4 sm:p-5">
          <h3 className="font-sans text-[0.9375rem] font-normal text-torch">{title}</h3>
          <ul className="mt-2 font-mono text-[0.8125rem] leading-7">
            {files.map(({ name, note, gone }) => (
              <li key={name} className={gone ? "text-soft line-through decoration-critical" : ""}>
                {name}
                {note && <span className="block pl-4 font-sans text-[0.9375rem] leading-6 text-soft">{note}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export interface Variant {
  text: string;
  before: Severity;
  after: Severity;
}

/** How both versions rated the other ways to do it. */
export function Variants({ variants, head }: { variants: Variant[]; head: [string, string, string] }) {
  return (
    <div className="panel mt-10 rounded-3xl p-3 sm:mt-12 sm:p-5">
      <table className="w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr className="text-[0.9375rem] text-soft">
            <th scope="col" className="px-3 pt-2 pb-3 font-normal">{head[0]}</th>
            <th scope="col" className="w-20 px-2 pt-2 pb-3 font-normal sm:w-36">{head[1]}</th>
            <th scope="col" className="w-20 px-2 pt-2 pb-3 font-normal sm:w-36">{head[2]}</th>
          </tr>
        </thead>
        <tbody>
          {variants.map(({ text, before, after }) => (
            <tr key={text} className="row align-baseline">
              <th scope="row" className="px-3 py-2.5 font-normal leading-snug">{text}</th>
              {[before, after].map((severity, index) => (
                <td key={index} className={`px-2 py-2.5 font-medium ${SEVERITY[severity].text}`}>{severity}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface RunText {
  title: string;
  verdict: string;
  outcome: string;
  note: string;
}

/** The findings of a real run, as pkgsnitch printed them. */
export function Run({ name, verdict, findings, text }: { name: string; verdict: Severity; findings: Finding[]; text: RunText }) {
  return (
    <div className="beam panel mt-10 rounded-3xl p-3 sm:mt-12 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 px-3 pt-2 pb-4">
        <h3 className="text-xl font-semibold sm:text-2xl">{text.title}</h3>
        <p className="text-soft">
          {text.verdict} <strong className={`font-semibold ${SEVERITY[verdict].text}`}>{verdict}</strong>, {text.outcome}
        </p>
      </div>
      <FindingList name={name} findings={findings} />
      <p className="px-3 pt-4 pb-2 text-[0.9375rem] leading-relaxed text-soft">{text.note}</p>
    </div>
  );
}

/** The added dependency, the only thing a reviewer could have seen. */
export function ManifestDiff({ label }: { label: string }) {
  const lines = ['"dependencies": {', '  "follow-redirects": "^1.15.11",', '  "form-data": "^4.0.5",', '  "proxy-from-env": "^2.1.0",'];
  return (
    <div role="img" aria-label={label} className="overflow-x-auto py-1 font-mono text-[0.8125rem] leading-8 sm:text-lg sm:leading-10">
      <div className="w-max min-w-full whitespace-pre text-soft">
        {lines.map((line) => <p key={line} className="px-3 sm:px-5">{`  ${line}`}</p>)}
        <p className="rounded-lg bg-torch/15 px-3 text-text sm:px-5"><span className="text-torch">+</span>{'   "plain-crypto-js": "^4.2.1"'}</p>
        <p className="px-3 sm:px-5">{"  }"}</p>
      </div>
    </div>
  );
}
