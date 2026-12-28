import { useEffect } from "react";
import logo from "../assets/logo-purple.png";
import "./Pages.css";

export default function ThankYouPage() {
  useEffect(() => {
    document.documentElement.lang = "fi";
    document.title = "Kiitos liittymisestä! | Studio Rowflow";
  }, []);

  return (
    <main className="rowflow-thankyou-page">
      <div className="rowflow-thankyou-card">

        <a href="/" className="rowflow-page-logo">
          <img src={logo} alt="Studio Rowflow" />
        </a>

        <div
          className="rowflow-thankyou-icon"
          aria-hidden="true"
        >
          ✓
        </div>

        <h1>Kiitos liittymisestä! 💜</h1>

        <p>
          Olet nyt mukana Studio Rowflow'n sähköpostilistalla.
        </p>

        <p>
          Saat sähköpostitse tiedon, kun ilmainen demo
          avautuu, sekä tärkeimmät Studio Rowflow -uutiset.
        </p>

        <div className="rowflow-thankyou-actions">
          <a href="/" className="primary-button">
            Tutustu Studio Rowflow'hun
          </a>

          <a href="/reader" className="secondary-button">
            Avaa Smart Reader
          </a>
        </div>

      </div>
    </main>
  );
}