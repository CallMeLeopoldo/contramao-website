/* eslint-disable import/no-named-as-default-member */
/* eslint-disable import/default */
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@Components/HOC";
import App from "./App";
import { useEffect, useState } from "react";
import AppMobile from "./AppMobile";
import "./tailwind.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Editorial from "./pages/Editoriais";
import EditorialMobile from "./pages/EditoriaisMobile";
import ArticlePage from "./pages/EditorialPage";
import Dossiers from "./pages/Dossiers";
import DossierPage from "./pages/DossierPage";

const Home = () => {
  const query = "(min-width: 768px)";
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isDesktop ? <App /> : <AppMobile />;
};

const Edicao = () => {
  const query = "(min-width: 768px)";
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isDesktop ? <Editorial /> : <EditorialMobile />;
};

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(
    <StrictMode>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dossiers" element={<Dossiers />} />
            <Route path="/dossier/:slug" element={<DossierPage />} />
            <Route path="/editoriais" element={<Edicao />} />
            <Route path="/editorial/:slug" element={<ArticlePage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </StrictMode>
  );
} else {
  throw new Error("Root element not found");
}
