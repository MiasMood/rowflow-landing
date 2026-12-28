import { motion } from "framer-motion";

export default function BetaSignup({ language }) {
  return (
    <section className="beta-section">
      <motion.div
        className="beta-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <span className="section-label">
          {language === "fi"
            ? "Ilmainen demo tulossa"
            : "Free demo coming soon"}
        </span>

        <h2>
          {language === "fi"
            ? "Haluatko päästä kokeilemaan Studio Rowflowta?"
            : "Would you like to try Studio Rowflow?"}
        </h2>

               <p>
          {language === "fi"
            ? "Tilaa ilmoitus, niin saat sähköpostin, kun ilmainen demo avautuu."
            : "Sign up to receive an email when the free demo launches."}
        </p>

        <p className="beta-language-note">
          {language === "fi"
            ? "Neulekaavioeditori julkaistaan ensin suomeksi. Englanninkielinen versio julkaistaan myöhemmin."
            : "The knitting chart editor will launch in Finnish first. The English version will be released at a later date."}
        </p>

        <form
          id="waitlist"
          className="beta-form"
          method="POST"
          action={
            language === "fi"
              ? "https://895010ca.sibforms.com/serve/MUIFABTJtFeV4RDbGvnugza8yH0F-zDeR4jP54gAZDvWdnHut9fYMTzk9xhZqqqqxFBVdSQB5DYUJgNMH7A8gYSygtvANcdKps16mtAWeOrWBeMwc47_6yYZfM4oy90C9tOOxjhk92TejGxJMlTYsWvWnml34SHygm_gZv9oL158_b-HCtbVi6Vou5Ac8jJzRw_sf21YuTTf7GvtLg=="
              : "https://895010ca.sibforms.com/serve/MUIFAK2yatVs9D6xICKvkaWi0Lq5glBicmKuRNUtPMXlXOQlFF21JOGuB4Ogw4k48vIJqz-FMv0A9OGy5WWcsvnkcDQxfZlnc2InY6RtWJdqYZKYYMSKZdajGMri8udq9lqaIJiDCV4aHlrKuhXFgRRfqkwTS8bdLu0bc6bZpZGBOY4wIPjpa6n4UaFGT3OapQHHLodyqM34mTmXhA=="
          }
          target="_blank"
        >
          <input
            type="email"
            name="EMAIL"
            required
            placeholder={
              language === "fi"
                ? "Sähköpostiosoitteesi"
                : "Your email address"
            }
          />

          <input
            type="hidden"
            name="LANGUAGE"
            value={language}
          />

                  <button type="submit">
            {language === "fi"
              ? "Ilmoita minulle"
              : "Notify me"}
          </button>

          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "8px",
              flex: "0 0 100%",
              fontSize: "13px",
              lineHeight: "1.5",
              textAlign: "left",
            }}
          >
            <input
              type="checkbox"
              name="OPT_IN"
              value="1"
              required
              style={{
                width: "16px",
                height: "16px",
                flexShrink: 0,
                marginTop: "2px",
                accentColor: "#59477a",
              }}
            />

            <span>
              {language === "fi"
                ? "Haluan saada sähköpostitse Studio Rowflown uutisia ja tietoa julkaisuista. Voin poistua sähköpostilistalta milloin tahansa."
                : "I agree to receive Studio Rowflow news and release updates by email. I can unsubscribe at any time."}
            </span>
          </label>

          <input
            type="text"
            name="email_address_check"
            value=""
            className="input--hidden"
            readOnly
          />

          <input
            type="hidden"
            name="locale"
            value={language === "fi" ? "fi" : "en"}
          />
        </form>

        <div className="beta-note">
          {language === "fi"
            ? "Saat vain tärkeimmät Studio Rowflow -uutiset."
            : "You'll only receive important Studio Rowflow updates."}
        </div>
      </motion.div>
    </section>
  );
}