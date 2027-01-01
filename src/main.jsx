import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/variables.css";
import "./styles/global.css";
import App from "./App.jsx";
import { ToastProvider } from "./components/Toast/Toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastProvider>
      {" "}
      <App />
    </ToastProvider>
  </StrictMode>
);
