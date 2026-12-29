// Every page as finished HTML. Only the start page needs JavaScript in the browser.

import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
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
  interactive: boolean;
}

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
