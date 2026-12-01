import { motion } from "framer-motion";

export default function FutureSection({
  language,
}) {
    const available =
    language === "fi"
      ? [
          {
            title: "Live Knit Preview – Neulenäkymä",
            text:
              "Näe kaaviosi neulepintana jo suunnitteluvaiheessa. Kokeile väriyhdistelmiä ja tarkastele kuvioiden toistumista vaaka- ja pystysuunnassa.",
          },
          {
            title: "Smart Numbering – Älykäs numerointi",
            text:
              "Seuraa kerroksia ja silmukkamääriä numeroinnilla, joka huomioi kaavion muotoilun ja Ei silmukkaa -alueet.",
          },
          {
            title: "Älykäs neulelaskuri ja sarjonta",
            text:
              "Laske neuleen mittoja oman neuletiheytesi perusteella ja suunnittele eri neulekokoja saman kaavion pohjalta.",
          },
          {
            title: "Muotoiltavat kaaviot",
            text:
              "Suunnittele lisäyksiä ja kavennuksia sisältäviä kaavioita Ei silmukkaa -työkalun avulla. Mukauta ruudukon mittasuhteet omaan neuletiheyteesi.",
          },
          {
            title: "Master Repeat",
            text:
              "Rakenna toistuvia kuvioita nopeammin ja päivitä toistot yhdestä master-kuviosta.",
          },
          {
            title: "Omat symbolit ja värikirjastot",
            text:
              "Luo omia neulesymboleita, nimeä värejä ja symboleita, rakenna väripaletteja ja hyödynnä referenssikuvia suunnittelussa.",
          },
          {
            title: "Smart Reader",
            text:
              "Seuraa kaaviota kerros kerrallaan neuloessasi ja keskity kulloinkin neulottavaan kerrokseen.",
          },
          {
            title: "Pilvitallennus ja projektikirjasto",
            text:
              "Järjestä projektisi kansioihin ja jatka työskentelyä eri laitteilla. Oma suunnittelutyötilasi kulkee aina mukanasi.",
          },
          {
            title: "PDF- ja PNG-vienti",
            text:
              "Vie suunnittelemasi kaaviot tulostettaviksi tai osaksi omia neuleohjeitasi.",
          },
        ]
      : [
          {
            title: "Live Knit Preview",
            text:
              "See your chart as knitted fabric while you design. Explore colour combinations and preview horizontal and vertical pattern repeats.",
          },
          {
            title: "Smart Numbering",
            text:
              "Follow rows and stitch counts with numbering that takes chart shaping and no-stitch areas into account.",
          },
          {
            title: "Smart Knitting Calculator and Size Grading",
            text:
              "Calculate garment measurements based on your knitting gauge and design different sizes using the same chart.",
          },
          {
            title: "Shaped Charts",
            text:
              "Design charts with increases and decreases using the no-stitch tool. Adjust grid proportions to match your knitting gauge.",
          },
          {
            title: "Master Repeat",
            text:
              "Build repeating motifs faster and update repeated sections from one master pattern.",
          },
          {
            title: "Custom Symbols and Colour Libraries",
            text:
              "Create custom knitting symbols, name colours and symbols, build colour palettes and use reference images in your designs.",
          },
          {
            title: "Smart Reader",
            text:
              "Follow your chart row by row while knitting and focus on the row you are currently working on.",
          },
          {
            title: "Cloud Storage and Project Library",
            text:
              "Organise your projects into folders and continue working across devices. Take your personal design workspace wherever you go.",
          },
          {
            title: "PDF and PNG Export",
            text:
              "Export your charts for printing or include them in your own knitting patterns.",
          },
        ];

  const upcoming =
    language === "fi"
      ? [
          {
            title: "Monipuolisemmat vientiominaisuudet",
            text:
              "Lisää tiedostomuotoja ja mahdollisuuksia mukauttaa kaavioiden, värien ja symboliselitteiden vientiä omiin tarpeisiin.",
          },
          {
            title: "Kaavioiden tuonti",
            text:
              "Tavoitteena on mahdollistaa muilla ohjelmistoilla tehtyjen kaavioiden tuominen Studio Rowflowhun jatkosuunnittelua varten.",
          },
          {
            title: "Neulenäkymän jatkokehitys",
            text:
              "Entistä monipuolisempi neulepinnan visualisointi, muotoillut neuleet sekä erilaisten neulepintojen esikatselu.",
          },
          {
            title: "Kokonaisen neuleohjeen suunnittelu",
            text:
              "Tulevaisuudessa tavoitteena on yhdistää kaaviot, laskelmat, selitteet, tekstit ja neuleohjeen taitto samaan työtilaan.",
          },
          {
            title: "Englanninkielinen editori",
            text:
              "Studio Rowflow kehitetään ensin suomeksi. Englanninkielinen käyttöliittymä on tulossa myöhemmin.",
          },
          {
            title: "Julkinen demo",
            text:
              "Tutustu Studio Rowflown käyttöliittymään ja kokeile editorin toimintoja ilmaiseksi ja rajoitetusti omilla laitteillasi ennen ostopäätöstä.",
          },
          {
            title: "Jatkuva kehitys",
            text:
              "Studio Rowflowta kehitetään aktiivisesti yhdessä testikäyttäjien kanssa, jotta työkalut vastaavat neulojien ja neulesuunnittelijoiden todellisiin tarpeisiin.",
          },
        ]
      : [
          {
            title: "More Flexible Export Options",
            text:
              "More file formats and options to customise the export of charts, colours and symbol legends.",
          },
          {
            title: "Chart Import",
            text:
              "The goal is to enable charts created in other software to be imported into Studio Rowflow for further design work.",
          },
          {
            title: "Enhanced Knit Preview",
            text:
              "More versatile knitted fabric visualisation, shaped garments and previews of different stitch textures.",
          },
          {
            title: "Complete Knitting Pattern Design",
            text:
              "The long-term goal is to bring charts, calculations, legends, written instructions and pattern layout into one workspace.",
          },
          {
            title: "English Editor",
            text:
              "Studio Rowflow is initially being developed in Finnish. An English interface will follow.",
          },
          {
            title: "Public Demo",
            text:
              "Explore the Studio Rowflow interface and try a limited selection of editor features for free on your own devices before purchasing.",
          },
          {
            title: "Continuous Development",
            text:
              "Studio Rowflow is actively developed together with beta testers to support the real needs of knitters and knitting designers.",
          },
        ];

  return (
    <section className="future-section">
      <div className="future-container">
        <motion.div
          className="future-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            {language === "fi"
              ? "Työkalut suunnittelun tueksi"
              : "Tools built for design"}
          </span>

          <h2>
            {language === "fi"
  ? "Monipuoliset työkalut neulesuunnitteluun."
  : "Versatile tools for knitting design."}
          </h2>

          <p>
            {language === "fi"
  ? "Studio Rowflow yhdistää luovan suunnittelun, neulepinnan visualisoinnin ja älykkäät laskentatyökalut samaan työtilaan. Palvelua kehitetään jatkuvasti käyttäjäpalautteen perusteella."
  : "Studio Rowflow brings creative design, knitted fabric visualisation and smart calculation tools together in one workspace. The service is continuously developed based on user feedback."}
          </p>

          <p className="future-device-note">
            {language === "fi"
  ? "Studio Rowflow toimii suoraan selaimessa ilman erillistä asennusta. Suunnittele tietokoneella tai tabletilla ja pidä kaaviosi mukana myös puhelimella. Pilvitallennuksen ansiosta voit jatkaa työskentelyä samalla käyttäjätilillä eri laitteilla."
  : "Studio Rowflow runs directly in your browser without installation. Design on your computer or tablet and access your charts on your phone. Cloud storage lets you continue working across devices using the same account."}
          </p>
        </motion.div>

        <div className="future-columns">
          <div className="future-column">
            <div className="future-status available">
              ✓
              {language === "fi"
  ? " Testikäytössä nyt"
  : " Currently in beta testing"}
            </div>

            <div className="future-grid">
              {available.map((item) => (
                <div
                  key={item.title}
                  className="future-card"
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="future-column">
            <div className="future-status upcoming">
              ◌
              {language === "fi"
                ? " Kehitteillä"
                : " In development"}
            </div>

            <div className="future-grid">
              {upcoming.map((item) => (
                <div
                  key={item.title}
                  className="future-card"
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}