export default function Features({ language }) {
  const fi = language === "fi";

  const features = fi
    ? [
        {
          title: "Monipuolinen neulekaavioeditori",
          description: "Suunnittele omia kirjoneule-, palmikko-, pitsi- ja pintaneulekaavioita. Voit muokata kaavion kokoa, mittasuhteita ja ruudukon ulkoasua. Älykäs numerointi huomioi myös muotoiltujen kaavioiden silmukkamäärät.",
        },
        {
          title: "Neulesymbolit ja väripaletit",
          description: "Hyödynnä neulesymbolikirjastoa, tallenna omat selitteesi ja lyhenteesi oletuksiksi ja kokoa suunnitelmiisi sopivia väripaletteja.",
        },
        {
          title: "Toistot ja Master Repeat",
          description: "Monista suunnittelemasi kuvio helposti. Master Repeat -toiminnon avulla voit muokata alkuperäistä kuviota ja päivittää siihen liittyvät toistot samalla kertaa.",
        },
        {
          title: "Oma projektikirjastosi",
          description: "Järjestä suunnitelmasi kansioihin ja säilytä projektisi pilvessä. Voit jatkaa keskeneräisiä töitäsi eri laitteilla.",
        },
        {
          title: "Smart Reader",
          description: "Seuraa neulekaavioitasi kerros kerrallaan ja hyödynnä kaavion lukemista helpottavia työkaluja neuloessasi.",
        },
      ]
    : [
        {
          title: "Versatile knitting chart editor",
          description: "Design your own colourwork, cable, lace and textured knitting charts. Adjust chart dimensions, proportions and grid appearance. Smart numbering also accounts for stitch counts in shaped charts.",
        },
               {
          title: "Knitting symbols and colour palettes",
          description: "Use the knitting symbol library, save your own descriptions and abbreviations as defaults, and build colour palettes for your designs.",
        },
        {
          title: "Repeats and Master Repeat",
          description: "Repeat your motifs effortlessly. With Master Repeat, you can edit the original motif and update its linked repeats at the same time.",
        },
        {
          title: "Your own project library",
          description: "Organise your designs into folders and store your projects in the cloud. Continue working on your projects across devices.",
        },
        {
          title: "Smart Reader",
          description: "Follow your knitting charts row by row and use helpful chart-reading tools while you knit.",
        },
      ];

  return (
    <section className="features-section" id="features">
      <div className="features-container">
        <div className="features-header">
          <span className="section-label">
            {fi ? "Ominaisuudet" : "Features"}
          </span>

          <h2>
            {fi
              ? "Lisää työkaluja neulesuunnitteluun"
              : "More tools for knitting design"}
          </h2>

          <p>
            {fi
              ? "Tutustu myös näihin Studio Rowflown ominaisuuksiin, jotka ovat parhaillaan suljetussa testikäytössä."
              : "Explore more Studio Rowflow features currently in closed beta testing."}
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="feature-card"
            >
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
