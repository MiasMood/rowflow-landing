import readerPreview from "../assets/reader-preview.png";

export default function ReaderSection({ language }) {
  const fi = language === "fi";

  return (
    <section className="reader-section" id="reader">
      <div className="reader-container">
        <div className="reader-content">
          <span className="reader-status">
            {fi ? "Käytettävissä jo nyt" : "Available now"}
          </span>

          <h2>Studio Rowflow Reader</h2>

          <h3>
            {fi
              ? "Keskity neulomiseen."
              : "Focus on your knitting."}
          </h3>

          <p>
            {fi
              ? "Reader on suunniteltu helpottamaan neulekaavioiden seuraamista neulomisen aikana. Voit keskittyä neulottavana olevaan kerrokseen ja edetä kaaviossa omaan tahtiisi."
              : "Reader is designed to make following knitting charts easier while you knit. Focus on your current row and work through your chart at your own pace."}
          </p>

          <p>
            {fi
              ? "Readerin käyttö on täysin ilmaista eikä vaadi kirjautumista. Kaaviosi käsitellään paikallisesti omalla laitteellasi, eikä niitä ladata palvelimelle tai jaeta muille. Voit käyttää Readeria tietokoneella, tabletilla ja puhelimella."
              : "Reader is completely free to use and requires no sign-in. Your charts are processed locally on your device and are never uploaded to a server or shared with others. You can use Reader on your computer, tablet or phone."}
          </p>

          <p>
            {fi
              ? "Sinun ei tarvitse odottaa neulekaavioeditorin julkaisua. Voit ottaa Readerin käyttöösi jo tänään."
              : "You don't need to wait for the knitting chart editor to launch. You can start using Reader today."}
          </p>

          <a href="/reader" className="primary-button">
            {fi ? "Avaa Reader" : "Open Reader"}
          </a>
        </div>

        <div className="reader-visual">
          <img
            src={readerPreview}
            alt={fi
              ? "Readerin kerroskorostus ja asetukset"
              : "Reader row highlighting and settings"}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
