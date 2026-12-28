import { useEffect } from "react";
import logo from "../assets/logo-purple.png";
import "./Pages.css";

const translations = {
  fi: {
    title: "Kiitos liittymisestä!",
    message: "Olet nyt mukana Studio Rowflow'n sähköpostilistalla.",
    description:
      "Saat sähköpostitse tiedon, kun ilmainen demo avautuu, sekä tärkeimmät Studio Rowflow -uutiset.",
    explore: "Tutustu Studio Rowflow'hun",
    reader: "Avaa Smart Reader",
  },
  en: {
    title: "Thank you for subscribing!",
    message: "You're now on the Studio Rowflow mailing list.",
    description:
      "We'll email you when the free demo becomes available and keep you updated with the most important Studio Rowflow news.",
    explore: "Explore Studio Rowflow",
    reader: "Open Smart Reader",
  },
};

export default function ThankYouPage({ language = "fi" }) {
  const t = translations[language] || translations.fi;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t.title} | Studio Rowflow`;
  }, [language, t.title]);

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

        <h1>{t.title} 💜</h1>

        <p>{t.message}</p>

        <p>{t.description}</p>

        <div className="rowflow-thankyou-actions">
          <a href="/" className="primary-button">
            {t.explore}
          </a>

          <a href="/reader" className="secondary-button">
            {t.reader}
          </a>
        </div>

      </div>
    </main>
  );
}