import type { ReactNode } from "react";
import { External, SiteFrame } from "@/components/SiteFrame";
import { CONTACT_MAIL, IMPRINT_URL } from "@/lib/site";

const mail = <a href={`mailto:${CONTACT_MAIL}`} className="link">{CONTACT_MAIL}</a>;

interface Section {
  title: string;
  text: ReactNode;
}

const english: Section[] = [
  {
    title: "In short",
    text: "This website sets no cookies, stores nothing in your browser and uses no analytics and no advertising. Fonts come from this domain. There is no account.",
  },
  {
    title: "Responsible",
    text: <>Benedikt Pankratz, {mail}. Further details are in the <External href={IMPRINT_URL}>legal notice</External>.</>,
  },
  {
    title: "The program",
    text: "This website describes pkgsnitch, it does not collect anything about its use. The program runs on your computer and downloads packages directly from npm, PyPI and the other registries it supports. It sends nothing to me.",
  },
  {
    title: "Hosting",
    text: (
      <>
        The website is hosted by Cloudflare, Inc. (USA). When you open a page, Cloudflare processes technical data that your browser sends automatically:
        IP address, time, requested page, browser and operating system. This is necessary to deliver the website and to protect it. The legal
        basis is Art. 6(1)(f) GDPR (legitimate interest in a secure and reliable website). Cloudflare states that it participates in the EU-U.S. Data Privacy Framework (Art. 45 GDPR). Details are in the{" "}
        <External href="https://www.cloudflare.com/privacypolicy/">privacy policy of Cloudflare</External>.
      </>
    ),
  },
  {
    title: "Your rights",
    text: (
      <>
        Under the GDPR you have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18),
        data portability (Art. 20) and objection to processing based on legitimate interest (Art. 21). You can also complain to a data
        protection authority (Art. 77). A short message to {mail} is enough.
      </>
    ),
  },
];

const german: Section[] = [
  {
    title: "Kurz gesagt",
    text: "Diese Website setzt keine Cookies, speichert nichts in deinem Browser und nutzt keine Analyse und keine Werbung. Die Schriften kommen von dieser Domain. Es gibt kein Konto.",
  },
  {
    title: "Verantwortlich",
    text: <>Benedikt Pankratz, {mail}. Die weiteren Angaben stehen im <External href={IMPRINT_URL}>Impressum</External>.</>,
  },
  {
    title: "Das Programm",
    text: "Diese Website beschreibt pkgsnitch, sie erfasst nichts über die Nutzung. Das Programm läuft auf deinem Rechner und lädt Pakete direkt von npm, PyPI und den anderen unterstützten Registries. An mich sendet es nichts.",
  },
  {
    title: "Hosting",
    text: (
      <>
        Die Website liegt bei Cloudflare, Inc. (USA). Beim Aufruf verarbeitet Cloudflare technische Daten, die dein Browser automatisch sendet:
        IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und Betriebssystem. Das ist nötig, um die Website auszuliefern und zu schützen.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und stabilen Website). Cloudflare nimmt nach eigenen Angaben am EU-U.S. Data Privacy Framework teil (Art. 45
        DSGVO). Einzelheiten stehen in den <External href="https://www.cloudflare.com/de-de/privacypolicy/">Datenschutzhinweisen von Cloudflare</External>.
      </>
    ),
  },
  {
    title: "Deine Rechte",
    text: (
      <>
        Nach der DSGVO hast du das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung
        (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitung aus berechtigtem Interesse (Art. 21). Du kannst dich auch
        bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77). Eine kurze Nachricht an {mail} genügt.
      </>
    ),
  },
];

function Policy({ id, lang, title, updated, sections }: { id: string; lang: string; title: string; updated: string; sections: Section[] }) {
  return (
    <article id={id} lang={lang} className="max-w-3xl">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-2 text-soft">{updated}</p>
      {sections.map((section) => (
        <section key={section.title} className="mt-9">
          <h3 className="text-xl font-semibold">{section.title}</h3>
          <p className="mt-2.5 leading-relaxed text-soft">{section.text}</p>
        </section>
      ))}
    </article>
  );
}

export function Privacy() {
  return (
    <SiteFrame>
    <div className="pt-10 sm:pt-16">
      <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">Privacy</h1>
      <p className="mt-5 flex flex-wrap gap-x-6 text-lg">
        <a href="#en" className="link inline-flex min-h-11 items-center">English</a>
        <a href="#de" lang="de" className="link inline-flex min-h-11 items-center">Deutsch</a>
      </p>
      <div className="mt-12 space-y-24">
        <Policy id="en" lang="en" title="Privacy policy" updated="Last updated: 29 December 2026" sections={english} />
        <Policy id="de" lang="de" title="Datenschutzerklärung" updated="Stand: 29. Dezember 2026" sections={german} />
      </div>
    </div>
    </SiteFrame>
  );
}
