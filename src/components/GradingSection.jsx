import stitchesPreview from "../assets/grading-stitches-web.jpg";
import measurementsPreview from "../assets/grading-measurements-web.jpg";

export default function GradingSection({ language }) {
  const fi = language === "fi";

  return (
    <section className="grading-section" id="grading">
      <div className="grading-container">
        <div className="grading-header">
          <span className="section-label">
            {fi
              ? "Älykkäät laskentatyökalut"
              : "Smart calculation tools"}
          </span>

          <h2>
            {fi
              ? "Vähemmän laskemista, enemmän suunnittelua"
              : "Less calculating, more designing"}
          </h2>

          <p>
            {fi
              ? "Hyödynnä neulekaaviosi tietoja suoraan suunnittelussa. Voit tarkastella kerroskohtaisia silmukkamääriä ja neuletiheyteen perustuvia mittoja sekä suunnitella neulemallisi eri kokoihin."
              : "Use the data from your knitting chart directly in your design process. Explore row-by-row stitch counts and gauge-based measurements, and plan your knitting patterns in different sizes."}
          </p>
        </div>

        <div className="grading-grid">
          <figure className="grading-figure">
            <img
              src={stitchesPreview}
              alt={fi
                ? "Neulekaavio ja eri kokojen silmukkamäärät"
                : "Knitting chart with stitch counts for different sizes"}
              loading="lazy"
            />
            <figcaption>
              {fi
                ? "Kerroskohtaiset silmukkamäärät eri koossa"
                : "Row-by-row stitch counts for different sizes"}
            </figcaption>
          </figure>

          <figure className="grading-figure">
            <img
              src={measurementsPreview}
              alt={fi
                ? "Neulekaavio ja eri kokojen mitat senttimetreinä"
                : "Knitting chart with measurements for different sizes"}
              loading="lazy"
            />
            <figcaption>
              {fi
                ? "Neuletiheyteen perustuvat mitat eri koossa"
                : "Gauge-based measurements for different sizes"}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
