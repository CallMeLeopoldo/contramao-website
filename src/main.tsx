/* eslint-disable import/no-named-as-default-member */
/* eslint-disable import/default */
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@Components/HOC";
import App from "./App";
import "./tailwind.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Editorial from "./pages/Editoriais";
import ArticlePage from "./pages/EditorialPage";

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(
    <StrictMode>
      <ThemeProvider>
        <App />
        <BrowserRouter>
          <Routes>
            <Route path="/editorial" element={<Editorial />} />
            <Route path="/editorial/:slug" element={<ArticlePage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </StrictMode>
  );
} else {
  throw new Error("Root element not found");
}
