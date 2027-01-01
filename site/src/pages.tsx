// Every page as finished HTML. Only the start page needs JavaScript in the browser.

import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { AxiosEnglish } from "./pages/axios/English";
import { AxiosGerman } from "./pages/axios/German";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Privacy } from "./pages/Privacy";

export interface Page {
  file: string;
  /** Public address, missing for pages that should not be found by search engines. */
  path?: string;
  title: string;
  description: string;
  html: string;
  lang?: "de";
  /** Picture for links in social networks, og.png if missing */
  image?: string;
  /** The same page in other languages, by language code */
  translations?: Record<string, string>;
  interactive: boolean;
}

const axios = { en: "/cases/axios", de: "/de/cases/axios" };

const html = (page: ReactNode) => renderToString(<StrictMode>{page}</StrictMode>);

export const pages: Page[] = [
  {
    file: "index.html",
    path: "/",
    title: "pkgsnitch: see what a package update really does",
    description:
      "pkgsnitch runs the old and the new version of an npm or PyPI package in a sandbox and shows what the new one does that the old one did not. With weekly results for 100 packages.",
    html: html(<Home />),
    interactive: true,
  },
  {
    file: "cases/axios.html",
    path: axios.en,
    title: "One more line in package.json: the axios attack, rebuilt | pkgsnitch",
    description:
      "The axios compromise of March 2026, rebuilt in a harmless form: what pkgsnitch saw, why the first run would have let it pass, and what it still cannot see.",
    html: html(<AxiosEnglish />),
    image: "og-axios.png",
    translations: axios,
    interactive: false,
  },
  {
    file: "de/cases/axios.html",
    path: axios.de,
    title: "Eine Zeile mehr in der package.json: der Angriff auf axios, nachgebaut | pkgsnitch",
    description:
      "Der Angriff auf axios vom März 2026, harmlos nachgebaut: was pkgsnitch gesehen hat, warum der erste Lauf ihn durchgelassen hätte und was es bis heute nicht sieht.",
    html: html(<AxiosGerman />),
    image: "og-axios-de.png",
    lang: "de",
    translations: axios,
    interactive: false,
  },
  {
    file: "privacy.html",
    path: "/privacy",
    title: "Privacy | pkgsnitch",
    description: "Which data this website processes, in English and German.",
    html: html(<Privacy />),
    interactive: false,
  },
  {
    file: "404.html",
    title: "Page not found | pkgsnitch",
    description: "This page does not exist.",
    html: html(<NotFound />),
    interactive: false,
  },
];
