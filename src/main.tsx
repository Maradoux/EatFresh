import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { SectionSidebar } from "./components/SectionSideBar";

const pageSections = [
  { id: "hero", label: "Fresh" },
  { id: "about", label: "About" },
  // add one entry per section you have
];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SectionSidebar sections={pageSections} offsetRight={32} hideOnMobile/>
    <App />
  </StrictMode>,
);
