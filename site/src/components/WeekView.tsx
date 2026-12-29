import { useMemo, useState, type PointerEvent } from "react";
import { FindingList } from "@/components/FindingList";
import { STATE_COLOR } from "@/components/severity";
import { External } from "@/components/SiteFrame";
import { packageUrl, STATES, type WatchedPackage, type Week } from "@/lib/watch";

const WIDTH = 1000;
const HEIGHT = 170;
const FIRST = 24;

function Bars({ packages, chosen, onChoose }: { packages: WatchedPackage[]; chosen: WatchedPackage; onChoose: (item: WatchedPackage) => void }) {
  const sorted = useMemo(() => [...packages].sort((a, b) => b.calls - a.calls), [packages]);
  const step = WIDTH / sorted.length;
  const largest = Math.log(Math.max(...sorted.map(({ calls }) => calls), 2));
  const point = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const item = sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * sorted.length)))];
    if (item) onChoose(item);
  };
  return (
    // The same choice is possible with the buttons of the list
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" className="h-40 w-full touch-pan-y sm:h-52" onPointerMove={point} onPointerDown={point}>
      <rect width={WIDTH} height={HEIGHT} fill="transparent" />
      {sorted.map((item, index) => {
        const height = Math.max(5, (Math.log(Math.max(item.calls, 1)) / largest) ** 2 * HEIGHT);
        return (
          <rect key={`${item.registry}/${item.name}`} x={index * step + step * 0.14} y={HEIGHT - height} width={step * 0.72} height={height} rx={2}
            className={`transition-opacity ${STATE_COLOR[item.state].bar} ${item === chosen ? "" : "opacity-65"}`} />
        );
      })}
    </svg>
  );
}

function Detail({ item }: { item: WatchedPackage }) {
  return (
    <div className="panel min-h-[21rem] rounded-3xl p-5 sm:p-7">
      <p className={`flex items-center gap-2.5 ${STATE_COLOR[item.state].text}`}>
        <span className={`size-2.5 rounded-full ${STATE_COLOR[item.state].dot}`} />{STATES[item.state].label}
      </p>
      <h3 className="mt-2 text-3xl font-semibold tracking-tight break-words">{item.name}</h3>
      <p className="mt-2 text-soft">
        {item.registry}, from {item.from} to <External href={packageUrl(item)}>{item.to}</External>
      </p>
      <p className="mt-5 leading-relaxed">
        {item.reason ?? (item.findings.length > 0
          ? `${item.calls.toLocaleString("en")} system calls recorded. New compared with the release before:`
          : `${item.calls.toLocaleString("en")} system calls recorded, and nothing that the release before did not already do.`)}
      </p>
      {item.findings.length > 0 && <div className="-mx-3 mt-3"><FindingList name="week" findings={item.findings} /></div>}
    </div>
  );
}

export function WeekView({ week }: { week: Week }) {
  const [chosen, setChosen] = useState(week.packages[0]!);
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const wanted = query.trim().toLowerCase();
  const found = week.packages.filter(({ name }) => name.toLowerCase().includes(wanted));
  const shown = all || wanted ? found : found.slice(0, FIRST);

  return (
    <div className="mt-10">
      <Bars packages={week.packages} chosen={chosen} onChoose={setChosen} />
      <p className="mt-3 text-sm text-soft">Each bar is a package. The higher the bar, the more system calls it made while it was installed and loaded.</p>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
        <div className="lg:sticky lg:top-6" aria-live="polite"><Detail key={chosen.name} item={chosen} /></div>
        <div>
          <label className="block">
            <span className="sr-only">Find a package</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a package"
              className="min-h-12 w-full rounded-xl bg-raised/80 px-4 placeholder:text-soft" />
          </label>
          <ul className="mt-3 grid grid-cols-1 gap-x-3 sm:grid-cols-2">
            {shown.map((item) => (
              <li key={`${item.registry}/${item.name}`}>
                <button type="button" aria-pressed={item === chosen} onClick={() => setChosen(item)}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left transition-colors ${item === chosen ? "bg-torch/14" : "hover:bg-raised/70"}`}>
                  <span className={`size-2.5 shrink-0 rounded-full ${STATE_COLOR[item.state].dot}`}><span className="sr-only">{STATES[item.state].label}: </span></span>
                  <span className="min-w-0 flex-1 truncate">{item.name}</span>
                  <span className="font-mono text-xs text-soft">{item.to}</span>
                </button>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="px-3 py-4 text-soft">This package is not on the list. <External href="https://github.com/Beneking102/pkgsnitch/blob/main/watch/packages.txt">Suggest it on GitHub</External>.</p>}
          {!all && !wanted && found.length > FIRST && (
            <button type="button" className="action action-quiet mt-4" onClick={() => setAll(true)}>Show all {found.length}</button>
          )}
        </div>
      </div>
    </div>
  );
}
