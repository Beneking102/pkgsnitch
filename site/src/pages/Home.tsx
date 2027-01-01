import type { ReactNode } from "react";
import { Comparison } from "@/components/Comparison";
import { CopyCommand } from "@/components/CopyCommand";
import { External, SiteFrame } from "@/components/SiteFrame";
import { WeekView } from "@/components/WeekView";
import weekData from "@/data/week.json";
import { ACTION_URL, RELEASES_URL } from "@/lib/site";
import { longDate, type Week } from "@/lib/watch";

const week = weekData as Week;
const notable = week.packages.filter(({ state }) => state === "look" || state === "new").length;

const PHASES: Array<{ title: string; text: string }> = [
  { title: "Fetch", text: "The package is downloaded with the network on. None of its code runs yet." },
  { title: "Install", text: "The network is cut. Install scripts run while every system call is recorded: each file opened, each program started, each connection attempted." },
  { title: "Load", text: "The package is loaded once, as your program would do it, and recorded again." },
];

const COMMANDS: Array<{ command: string; text: string }> = [
  { command: "pkgsnitch diff express 4.21.2 5.1.0", text: "Compares two versions of an npm package. For Python, write pypi: before the name." },
  { command: "pkgsnitch lock --since origin/main", text: "Checks everything a branch changes in the lockfile, for example before you merge a pull request from a bot." },
  { command: "pkgsnitch updates", text: "Finds newer versions of your dependencies, tests each one and says which to apply, review or hold." },
  { command: "pkgsnitch outdated", text: "Lists pinned versions that are behind, in ten ecosystems from npm to Maven and Conan. Runs no package code." },
];

const ACTION = `- uses: Beneking102/pkgsnitch@v0.3.0
  with:
    lockfile: package-lock.json`;

function Way({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="row grid grid-cols-1 gap-x-12 gap-y-4 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <div className="space-y-4 leading-relaxed text-soft">{children}</div>
    </div>
  );
}

export function Home() {
  return (
    <SiteFrame>
      <div className="pt-8 pb-12 sm:pt-14">
        <h1 className="max-w-5xl text-[2.6rem] leading-[1.03] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          The version number changed. What else did?
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft sm:text-xl sm:leading-relaxed">
          pkgsnitch runs the old and the new version of a package in a sandbox and shows what the new one does that the old one did not. For npm and Python.
        </p>
        <p className="mt-7 flex flex-wrap gap-3">
          <a href="#install" className="action action-main">Install pkgsnitch</a>
          <a href="#week" className="action action-quiet">See the weekly results</a>
        </p>
      </div>

      <Comparison />

      <section id="week" className="pt-24 sm:pt-36">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
          {week.packages.length} popular packages, {notable === 0 ? "none" : notable} with new behavior
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
          Once a week, pkgsnitch compares the latest release of {week.packages.length} widely used packages with the release before it. This is the
          result of {longDate(week.date)}. The <External href="/watch.json">raw data</External> is available too.
        </p>
        <WeekView week={week} />
      </section>

      <section id="how" className="pt-24 sm:pt-36">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">It watches, it does not guess</h2>
        <ol className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {PHASES.map(({ title, text }, index) => (
            <li key={title}>
              <h3 className="text-2xl font-semibold"><span className="mr-3 text-torch">{index + 1}</span>{title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-x-12 gap-y-8 text-lg leading-relaxed md:grid-cols-2">
          <p>
            Inside the sandbox lies bait: SSH keys, tokens and cloud credentials that are worth nothing but carry a marker. If the marker turns up in a
            request or a host name, the package is stealing.
          </p>
          <p>
            Every host name is answered by a sinkhole in the container. A package that phones home tells it the address and the request, and nothing
            leaves the computer.
          </p>
        </div>
      </section>

      <section className="pt-24 sm:pt-36">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Put to the test with the axios attack</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
          In March 2026, two versions of axios carried a trojan. I rebuilt the attack in a harmless form. The first time, pkgsnitch would have let it
          through. The case study shows why, what has changed since, and what it still cannot see.
        </p>
        <p className="mt-7 flex flex-wrap gap-3">
          <a href="/cases/axios" className="action action-main">Read the case study</a>
          <a href="/de/cases/axios" hrefLang="de" lang="de" className="action action-quiet">Auf Deutsch lesen</a>
        </p>
      </section>

      <section className="pt-24 sm:pt-36">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Four commands for four questions</h2>
        <dl className="mt-10">
          {COMMANDS.map(({ command, text }) => (
            <div key={command} className="row grid grid-cols-1 items-start gap-x-12 gap-y-4 py-6 lg:grid-cols-2">
              <dt><CopyCommand command={command} /></dt>
              <dd className="leading-relaxed text-soft lg:pt-2.5">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="install" className="pt-24 sm:pt-36">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Install it</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">pkgsnitch is a single file without dependencies. It needs Docker for the sandbox.</p>
        <div className="mt-6">
          <Way title="Ready-made program">
            <p>For Linux, macOS with Apple chips and Windows.</p>
            <p><External href={RELEASES_URL} className="action action-main">Download from GitHub</External></p>
          </Way>
          <Way title="With Rust">
            <CopyCommand command="cargo install --git https://github.com/Beneking102/pkgsnitch" />
          </Way>
          <Way title="In pull requests on GitHub">
            <p>The <External href={ACTION_URL}>action</External> writes the result as a comment and stops the check if something serious is new.</p>
            <pre tabIndex={0} aria-label="Example for a workflow" className="overflow-x-auto rounded-2xl bg-raised/80 p-4 font-mono text-[0.8125rem] leading-7 text-text"><code>{ACTION}</code></pre>
          </Way>
        </div>
      </section>

      <section className="grid gap-x-14 gap-y-6 pt-24 sm:pt-32 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What it cannot see</h2>
        <ul className="space-y-4 text-lg leading-relaxed text-soft">
          <li>Code that waits for a date or a certain call stays quiet in a short run. A clean result means that nothing new was observed, not that a release is safe.</li>
          <li>With the network cut, a program that an install script wants to download is reported, but not examined.</li>
          <li>A container is not a perfect wall. Run pkgsnitch where that is acceptable, for example in a build system.</li>
        </ul>
      </section>
    </SiteFrame>
  );
}
