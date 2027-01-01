import type { ReactNode } from "react";
import { ManifestDiff, type Variant } from "@/components/Article";
import { External, SiteFrame } from "@/components/SiteFrame";
import runs from "@/data/axios.json";
import { REPOSITORY_URL } from "@/lib/site";
import type { Finding } from "@/lib/watch";

export const before = runs.before as Finding[];
export const after = runs.after as Finding[];
/** What stands in setup.js, and what it turns into when it runs. */
export const script = runs.script;

type VariantName = keyof typeof runs.variants;

/** The other ways to do it, each with the verdicts of both versions. */
export function variants(texts: Record<VariantName, string>): Variant[] {
  return (Object.keys(texts) as VariantName[]).map((name) => ({ text: texts[name], ...(runs.variants[name] as Omit<Variant, "text">) }));
}

export const SOURCE = {
  report: "https://github.com/axios/axios/issues/10636",
  datadog: "https://securitylabs.datadoghq.com/articles/axios-npm-supply-chain-compromise/",
  elastic: "https://www.elastic.co/security-labs/axios-one-rat-to-rule-them-all",
  stepsecurity: "https://www.stepsecurity.io/blog/axios-compromised-on-npm-malicious-versions-drop-remote-access-trojan",
  advisory: "https://github.com/advisories/GHSA-fw8c-xr5c-95f9",
  chalk: "https://github.com/advisories/GHSA-2v46-p5h4-248w",
  debug: "https://github.com/advisories/GHSA-4x49-vf9v-38px",
  npm: "https://docs.npmjs.com/cli/v11/using-npm/config#min-release-age",
  plain: "https://github.com/advisories/GHSA-2x9r-6wxq-hrr7",
  ci: "https://docs.npmjs.com/cli/v11/commands/npm-ci",
  pnpm: "https://pnpm.io/supply-chain-security",
  axiosCase: `${REPOSITORY_URL}/tree/main/demo/axios-2026`,
  chalkCase: `${REPOSITORY_URL}/tree/main/demo/chalk-2025`,
};

export const NPMRC = `min-release-age=3
ignore-scripts=true`;

export const HISTORY = "git log --all --oneline -S plain-crypto-js";

export const TRY = `git clone https://github.com/Beneking102/pkgsnitch
cd pkgsnitch
sh demo/axios-2026/pack.sh
pkgsnitch diff --explain \\
  pkgsnitch-case-http-1.14.0.tgz \\
  pkgsnitch-case-http-1.14.1.tgz`;

interface FrameProps {
  lang: "en" | "de";
  title: string;
  lead: string;
  date: { iso: string; text: string };
  other: { href: string; lang: string; text: string };
  diff: { label: string; text: ReactNode };
  sources: { title: string; items: Array<{ href: string; text: string }> };
  children: ReactNode;
}

/** Everything both languages share: opening, the changed line, sources. */
export function CaseFrame({ lang, title, lead, date, other, diff, sources, children }: FrameProps) {
  return (
    <SiteFrame lang={lang}>
      <article lang={lang}>
        <header className="pt-8 pb-12 sm:pt-14">
          <h1 className="max-w-5xl text-[2.6rem] leading-[1.03] font-semibold tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft sm:text-xl sm:leading-relaxed">{lead}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-6 text-soft">
            <span>Benedikt Pankratz, <time dateTime={date.iso}>{date.text}</time></span>
            <a href={other.href} hrefLang={other.lang} lang={other.lang} className="link inline-flex min-h-11 items-center">{other.text}</a>
          </p>
        </header>
        <figure className="beam panel rounded-3xl p-5 sm:p-8">
          <ManifestDiff label={diff.label} />
          <figcaption className="mt-5 max-w-2xl px-3 leading-relaxed text-soft sm:px-5">{diff.text}</figcaption>
        </figure>
        {children}
        <footer className="grid grid-cols-1 gap-x-14 gap-y-5 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <h2 className="text-2xl font-semibold tracking-tight">{sources.title}</h2>
          <ul className="max-w-2xl text-soft">
            {sources.items.map(({ href, text }) => (
              <li key={href} className="row py-2.5 leading-relaxed"><External href={href}>{text}</External></li>
            ))}
          </ul>
        </footer>
      </article>
    </SiteFrame>
  );
}
