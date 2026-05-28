import Header from "../components/Header";
import Footer from "../components/Footer";

import turboDigital from "../images/TurboDigital.png";

import "../styles/SponsorDetails.css";

function SponsorDetails() {
  return (
    <>
      <Header />

      <section className="sponsor-details">

        <div className="sponsor-container">

          <img
            src={turboDigital}
            alt="Turbo Digital"
            className="details-logo"
          />

          <h1>
            Turbo Digital
          </h1>

          <div className="company-meta">

            <p>
              <strong>Established:</strong> 2020
            </p>

            <p>
              <strong>Employees:</strong> 25+
            </p>

            <p>
              <strong>Location:</strong> Mumbai
            </p>

          </div>

          <p style={{ whiteSpace: "pre-line" }}>

            Turbo Lights operating under the TurboDigital brand is a leading Indian lighting manufacturer specializing in premium residential, commercial, and infrastructure lighting solutions.

            {"\n"}

            The company provides advanced LED fixtures, decorative lighting systems, industrial lighting, and modern architectural illumination products for businesses and infrastructure projects.

            {"\n"}

            Turbo Digital serves commercial offices, hospitality spaces, government projects, retail environments, and modern residential developments with energy-efficient lighting technology.

            {"\n"}

            Their product range includes LED panel lights, decorative indoor lighting, industrial fixtures, smart lighting systems, and modern infrastructure illumination solutions engineered for durability and performance.

          </p>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default SponsorDetails;