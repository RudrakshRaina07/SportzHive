import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { SportsProvider } from "./context/SportsContext";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <SportsProvider>
        <App />
      </SportsProvider>
    </BrowserRouter>
  </StrictMode>
);