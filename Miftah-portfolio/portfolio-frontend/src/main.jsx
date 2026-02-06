// main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// 1. Third-party libraries first
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/animate.min.css";

// 2. Your global/base styles
import "./index.css";

// 3. Template-specific overrides
import "./assets/css/style.css";
import "./assets/css/responsive.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
