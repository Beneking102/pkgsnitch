import type { ReactNode } from "react";
import { LogoMark } from "@/components/Logo";
import { IMPRINT_URL, REPOSITORY_URL } from "@/lib/site";

const quietLink = "inline-flex min-h-11 items-center text-soft transition-colors hover:text-text";

export function External({ href, className = "link", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

const TEXT = {
  en: {
    main: "Main",
    week: "Weekly results",
    install: "Install",
    study: "Case study",
    studyHref: "/cases/axios",
    about:
      "pkgsnitch is free software under the MIT License. It is not affiliated with npm, PyPI or the packages named here. New behavior is a fact about what the code did in a sandbox, not a judgment about the people behind it.",
    legal: "Legal",
    imprint: "Legal notice",
    privacy: "Privacy",
    privacyHref: "/privacy",
  },
  de: {
    main: "Hauptmenü",
    week: "Ergebnisse",
    install: "Installieren",
    study: "Fallstudie",
    studyHref: "/de/cases/axios",
    about:
      "pkgsnitch ist freie Software unter der MIT-Lizenz und gehört weder zu npm noch zu PyPI oder den genannten Paketen. Neues Verhalten beschreibt, was der Code in einer Sandbox getan hat. Über die Menschen dahinter sagt es nichts.",
    legal: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    privacyHref: "/privacy#de",
  },
};

export function SiteFrame({ lang = "en", children }: { lang?: "en" | "de"; children: ReactNode }) {
  const text = TEXT[lang];
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5 sm:py-7">
        <a href="/" className="flex min-h-11 items-center gap-3">
          <LogoMark />
          <span className="font-display text-lg font-semibold tracking-tight">pkgsnitch</span>
        </a>
        <nav aria-label={text.main} className="flex items-center gap-6">
          <a href="/#week" className={`${quietLink} max-sm:hidden`}>{text.week}</a>
          <a href={text.studyHref} className={quietLink}>{text.study}</a>
          <a href="/#install" className={quietLink}>{text.install}</a>
          <External href={REPOSITORY_URL} className={`${quietLink} max-sm:hidden`}>GitHub</External>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-24 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 pb-10 text-sm text-soft">
        <p className="max-w-2xl leading-relaxed">{text.about}</p>
        <nav aria-label={text.legal} className="flex flex-wrap gap-x-6">
          <External href={IMPRINT_URL} className={quietLink}>{text.imprint}</External>
          <a href={text.privacyHref} className={quietLink}>{text.privacy}</a>
          <External href="https://benedikt-pkr.info" className={quietLink}>Benedikt Pankratz</External>
        </nav>
      </footer>
    </div>
  );
}
