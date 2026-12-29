import "./styles.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Home } from "./pages/Home";

const root = document.getElementById("root")!;
const app = <StrictMode><Home /></StrictMode>;

// The build writes finished HTML, the development server starts with an empty page.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
