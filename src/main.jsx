import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ThankYouPage from "./pages/ThankYouPage.jsx";
import { Analytics } from "@vercel/analytics/react";

const pathname = window.location.pathname.replace(/\/+$/, "");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      {pathname === "/kiitos" ? (
  <ThankYouPage language="fi" />
) : pathname === "/thank-you" ? (
  <ThankYouPage language="en" />
) : (
  <App />
)}

      <Analytics />
    </>
  </StrictMode>
);