export default function FutureSection({ language }) {
  const fi = language === "fi";

  const versions = fi
    ? [
        {
          name: "Demo",
          subtitle: "Tutustu ilmaiseksi",
          description: "Voit tutustua Studio Rowflown käyttöliittymään ja kokeilla editorin toimintoja ilmaiseksi ennen ostopäätöstä.",
          items: [
            "Tutustu editoriin omalla laitteellasi.",
            "Kokeile suunnittelutyökaluja.",
            "Tutustu Studio Rowflown mahdollisuuksiin.",
          ],
        },
        {
          name: "Pro",
          subtitle: "Oma neulesuunnittelun työtilasi",
          description: "Saat käyttöösi monipuoliset työkalut omien neulekaavioiden suunnitteluun, muokkaamiseen ja viimeistelyyn.",
          items: [
            "Monipuolinen neulekaavioeditori.",
            "Älykkäät suunnittelu- ja laskentatyökalut.",
            "Vientistudio.",
            "Projektikirjasto ja pilvitallennus.",
          ],
        },
        {
          name: "Studio",
          subtitle: "Suunnittelusta julkaisuun",
          description: "Studio on suunniteltu sinulle, joka haluat suunnitella ja viimeistellä kokonaisia neuleohjeita samassa työtilassa.",
          items: [
            "Kaikki Pro-version ominaisuudet.",
            "Entistä monipuolisempi Vientistudio.",
            "Neuleohjeiden kirjoittaminen ja muokkaaminen.",
            "Mahdollisuus lisätä testineulojia.",
          ],
        },
      ]
    : [
        {
          name: "Demo",
          subtitle: "Explore for free",
          description: "Explore the Studio Rowflow interface and try the editor's tools for free before deciding to purchase.",
          items: [
            "Explore the editor on your own device.",
            "Try the design tools.",
            "Discover what Studio Rowflow can offer.",
          ],
        },
        {
          name: "Pro",
          subtitle: "Your knitting design workspace",
          description: "Access versatile tools for designing, editing and finishing your own knitting charts.",
          items: [
            "Versatile knitting chart editor.",
            "Smart design and calculation tools.",
            "Export Studio.",
            "Project library and cloud storage.",
          ],
        },
        {
          name: "Studio",
          subtitle: "From design to publication",
          description: "Studio is designed for you if you want to create and finish complete knitting patterns in one workspace.",
          items: [
            "All Pro features.",
            "An enhanced Export Studio.",
            "Knitting pattern writing and editing.",
            "The ability to add test knitters.",
          ],
        },
      ];

  return (
    <section className="future-section" id="versions">
      <div className="future-container">
        <div className="future-header">
          <span className="section-label">
            {fi ? "Tulossa" : "Coming soon"}
          </span>

          <h2>
            {fi
              ? "Löydä oma tapasi suunnitella"
              : "Find your own way to design"}
          </h2>

          <p>
            {fi
              ? "Studio Rowflow on parhaillaan suljetussa testikäytössä. Tulevaisuudessa voit valita omiin tarpeisiisi sopivan version. Neulekaavioeditori julkaistaan ensin suomeksi ja myöhemmin englanniksi."
              : "Studio Rowflow is currently in closed beta testing. In the future, you will be able to choose the version that best suits your needs. The knitting chart editor will launch in Finnish first, followed by the English version."}
          </p>
        </div>

        <div className="versions-grid">
          {versions.map((version) => (
            <article
              key={version.name}
              className={
                version.name === "Demo"
                  ? "version-card version-card-demo"
                  : "version-card"
              }
            >
              <span className="version-status">
                {fi ? "Tulossa" : "Coming soon"}
              </span>

              <h3>{version.name}</h3>
              <h4>{version.subtitle}</h4>
              <p>{version.description}</p>

              <ul>
                {version.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {version.name === "Demo" && (
                <a href="#waitlist" className="primary-button">
                  {fi
                    ? "Ilmoita, kun demo avautuu"
                    : "Notify me when the demo launches"}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
