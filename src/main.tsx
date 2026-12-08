
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/fonts.css";
  import "./styles/index.css";
  // Apply theme BEFORE React renders - so ALL users see correct theme colors
  import { getTheme, applyThemeCSSVars } from "./app/data/theme";
  applyThemeCSSVars(getTheme());

  createRoot(document.getElementById("root")!).render(<App />);
  