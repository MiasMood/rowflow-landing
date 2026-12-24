import exportPreview from "../assets/export-studio-web.jpg";

export default function ExportSection({ language }) {
  const fi = language === "fi";

  return (
    <section className="export-section" id="export-studio">
      <div className="export-container">
        <div className="export-visual">
          <img
            src={exportPreview}
            alt={fi
              ? "Vientistudiossa viimeistelty Kissapäivät-neuleohjeen sivu"
              : "A knitting pattern page created in Export Studio"}
            loading="lazy"
          />
        </div>

        <div className="export-content">
          <span className="section-label">
            {fi
              ? "Suunnittelusta julkaisuun"
              : "From design to publication"}
          </span>

          <h2>
            {fi
              ? "Viimeistele suunnitelmasi Vientistudiossa"
              : "Bring your designs together in Export Studio"}
          </h2>

          <p>
            {fi
              ? "Voit yhdistää neulekaavioita, ohjetekstejä, värejä ja symboliselitteitä samaan kokonaisuuteen. Mukauta ulkoasua omien tarpeidesi ja brändisi mukaiseksi."
              : "Combine knitting charts, instructions, colours and symbol legends in one layout. Customise the appearance to suit your needs and your brand."}
          </p>

          <p>
            {fi
              ? "Tarkastele lopputulosta esikatselussa ennen tallentamista. Voit hyödyntää valmiita sivuja omissa neuleohjeissasi, yhteisneulonnoissa tai julkaisuissasi."
              : "Preview your finished layout before exporting. Use your pages in knitting patterns, knit-alongs or publications."}
          </p>

          <div className="export-formats">
            <span>PDF</span>
            <span>PNG</span>
            <span>JPG</span>
          </div>

          <p className="export-availability">
            {fi
              ? "Vientistudio on parhaillaan suljetussa testikäytössä."
              : "Export Studio is currently in closed beta testing."}
          </p>
        </div>
      </div>
    </section>
  );
}
