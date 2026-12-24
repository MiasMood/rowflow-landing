import miaPhoto from "../assets/miasumell-web.jpg";

export default function About({ language }) {
  const fi = language === "fi";

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src={miaPhoto}
            alt="Mia Sumell"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <h2>
            {fi
              ? "Neulesuunnittelijalta neulojalle"
              : "From a knitting designer to a knitter"}
          </h2>

          <p>
            {fi
              ? "Hei, olen Mia Sumell, neulesuunnittelija, SullaVikat-brändin luoja ja Studio Rowflown perustaja."
              : "Hi, I'm Mia Sumell, a knitting designer, the creator of the SullaVikat brand and the founder of Studio Rowflow."}
          </p>

          <p>
            {fi
              ? "Omassa suunnittelutyössäni olen käyttänyt vuosien varrella erilaisia ohjelmia neulekaavioiden piirtämiseen, laskemiseen, neuleohjeiden kirjoittamiseen ja taittamiseen. Olen usein kaivannut työkalua, jossa voisin tehdä nämä kaikki samassa paikassa."
              : "Over the years, I have used various tools for drawing knitting charts, making calculations, writing patterns and designing layouts. I have often wished for a workspace where I could do all of these things in one place."}
          </p>

          <p>
            <strong>
              {fi
                ? "Siitä syntyi ajatus Studio Rowflowsta."
                : "That's how the idea for Studio Rowflow was born."}
            </strong>
          </p>

          <p>
            {fi
              ? "Haluan tehdä neulesuunnittelusta helpompaa ja sujuvampaa riippumatta siitä, suunnitteletko neuleita omaksi iloksesi, järjestätkö yhteisneulontoja vai julkaisetko omia neuleohjeitasi."
              : "I want to make knitting design easier and more enjoyable, whether you design for your own pleasure, organise knit-alongs or publish your own knitting patterns."}
          </p>

          <p>
            {fi
              ? "Kehitän Studio Rowflowta yhdessä neulojien ja neulesuunnittelijoiden kanssa. Käyttäjien kokemukset ja toiveet auttavat minua rakentamaan työkalua, joka palvelee meitä kaikkia mahdollisimman hyvin."
              : "I'm developing Studio Rowflow together with knitters and knitting designers. Their experiences and feedback help me build a tool that meets our real needs."}
          </p>

          <div className="about-signature">
            <strong>Mia Sumell</strong>
            <span>
              {fi
                ? "Neulesuunnittelija ja Studio Rowflown perustaja"
                : "Knitting designer and founder of Studio Rowflow"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
