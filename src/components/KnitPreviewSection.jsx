import knitPreview from "../assets/knit-preview-flower-web.jpg";

export default function KnitPreviewSection({ language }) {
  const fi = language === "fi";

  return (
    <section className="knit-preview-section" id="knit-preview">
      <div className="knit-preview-container">
        <div className="knit-preview-header">
          <span className="section-label">
            {fi
              ? "Neulenäkymä – Live Knit Preview"
              : "Live Knit Preview"}
          </span>

          <h2>
            {fi
              ? "Näe suunnitelmasi neulepintana"
              : "See your design as knitted fabric"}
          </h2>

          <p>
            {fi
              ? "Tarkastele suunnittelemaasi kirjoneulekuviota neulepintana jo ennen ensimmäisen silmukan neulomista. Kokeile erilaisia väriyhdistelmiä ja näe, miltä kuviosi näyttää toistuvana pintana, muotoiltuna kappaleena tai kaarrokkeena."
              : "Visualise your colourwork design as knitted fabric before knitting your first stitch. Explore different colour combinations and see how your motif looks as a repeating pattern, a shaped piece or a yoke."}
          </p>

          <p>
            {fi
              ? "Neulenäkymä auttaa hahmottamaan kuvioiden mittasuhteita, toistuvuutta ja kokonaisuutta suunnittelun aikana."
              : "Live Knit Preview helps you understand the proportions, repeats and overall appearance of your design as you work."}
          </p>
        </div>

        <figure className="knit-preview-figure">
          <img
            src={knitPreview}
            alt={fi
              ? "Kukkakuvion neulekaavio ja toistuvan neulepinnan esikatselu"
              : "Floral knitting chart and repeating knitted fabric preview"}
            loading="lazy"
          />
          <figcaption>
            {fi
              ? "Neulekaavio ja neulepinnan esikatselu rinnakkain."
              : "Knitting chart and knitted fabric preview side by side."}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
