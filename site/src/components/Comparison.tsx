import { FindingList } from "@/components/FindingList";
import { External } from "@/components/SiteFrame";
import demo from "@/data/demo.json";
import { REPOSITORY_URL } from "@/lib/site";
import type { Finding } from "@/lib/watch";

const PHASES = [
  { id: "manifest", title: "In its package.json" },
  { id: "install", title: "While it is installed" },
  { id: "import", title: "When it is loaded" },
];

/** What a reviewer sees next to what the sandbox saw, from a real run with the demo package. */
export function Comparison() {
  const findings = demo.findings as Finding[];
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)]">
      <div className="panel rounded-3xl p-5 sm:p-7 lg:sticky lg:top-6">
        <h2 className="font-sans font-medium text-soft">What the pull request shows</h2>
        <div className="mt-5 overflow-hidden rounded-xl font-mono text-[0.8125rem] leading-8">
          <p className="bg-critical/12 px-3"><span className="mr-2 text-critical select-none">-</span>"{demo.package}": "{demo.old}"</p>
          <p className="bg-low/12 px-3"><span className="mr-2 text-low select-none">+</span>"{demo.package}": "{demo.new}"</p>
        </div>
        <p className="mt-6 leading-relaxed text-soft">
          One changed line, a patch release. The function it exports is the same as before.
        </p>
        <p className="mt-4 leading-relaxed text-soft">
          This is a real run with the <External href={`${REPOSITORY_URL}/tree/main/demo/1.0.1`}>demo package</External> of the project. It imitates a
          hijacked release and is harmless: its host names cannot exist, and the credentials are bait. Open a line on the list to see the evidence.
        </p>
      </div>
      <div className="beam panel rounded-3xl p-3 sm:p-5">
        <h2 className="px-3 pt-2 font-sans font-medium text-soft">What pkgsnitch saw, {findings.length} things the old version did not do</h2>
        {PHASES.map(({ id, title }) => (
          <section key={id} className="mt-5">
            <h3 className="px-3 pb-1 font-display text-lg font-semibold text-torch">{title}</h3>
            <FindingList name="demo" findings={findings.filter(({ phase }) => phase === id)} />
          </section>
        ))}
      </div>
    </div>
  );
}
