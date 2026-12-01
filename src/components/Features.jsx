import { motion } from "framer-motion";

export default function Features({
  language,
}) {
    const features =
    language === "fi"
      ? [
          {
            title: "Suunnittele vapaasti",
            text:
              "Luo kirjoneule-, palmikko- ja pitsikaavioita. Muotoile kaavioita, toista kuvioita ja hyödynnä monipuolisia piirtotyökaluja.",
          },
          {
            title: "Näe ideasi neulepintana",
            text:
              "Kokeile väriyhdistelmiä, tarkastele mallikertojen toistumista ja esikatsele suunnitelmaasi ennen neulomista.",
          },
          {
            title: "Vähemmän laskemista",
            text:
              "Hyödynnä älykästä numerointia, neuletiheyteen perustuvaa neulelaskuria ja sarjontaa eri neulekokojen suunnittelussa.",
          },
          {
            title: "Oma suunnittelutyötilasi",
            text:
              "Luo omia symboleita ja väripaletteja, järjestä projektisi kansioihin ja jatka suunnittelua eri laitteilla pilvitallennuksen avulla.",
          },
        ]
      : [
          {
            title: "Design freely",
            text:
              "Create colourwork, cable and lace charts. Shape your charts, repeat motifs and explore versatile drawing tools.",
          },
          {
            title: "See your ideas come to life",
            text:
              "Explore colour combinations, preview pattern repeats and see your design as knitted fabric before you start knitting.",
          },
          {
            title: "Less manual calculation",
            text:
              "Use smart numbering, gauge-based knitting calculations and size grading to design different garment sizes.",
          },
          {
            title: "Your personal design workspace",
            text:
              "Create custom symbols and colour palettes, organise projects into folders and continue designing across devices with cloud storage.",
          },
        ];

  return (
    <section className="features-section">
      <div className="features-container">
        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            {language === "fi"
              ? "Miksi Studio Rowflow?"
              : "Why Studio Rowflow?"}
          </span>

          <h2>
            {language === "fi"
  ? "Suunnittele, kokeile ja viimeistele"
  : "Design, preview and refine in one workspace."}
          </h2>

          <p>
            {language === "fi"
              ? "Työkalut on rakennettu helpottamaan oikeita neulesuunnittelun tilanteita – ei vain ruutujen täyttämistä."
              : "Tools designed around real knitting design workflows — not just filling cells in a grid."}
          </p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
            >
              <div className="feature-glow"></div>

              <h3>{feature.title}</h3>

              <p>{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}