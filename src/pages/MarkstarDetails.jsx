import Header from "../components/Header";
import Footer from "../components/Footer";

import markstar from "../images/Markstar.png";

import "../styles/SponsorDetails.css";

function SponsorDetails() {
  return (
    <>
      <Header />

      <section className="sponsor-details">

        <div className="sponsor-container">

          <img
            src={markstar}
            alt="Markstar"
            className="details-logo"
          />

          <h1>
            Markstar Lighting Solution
          </h1>

          <div className="company-meta">

            <p>
              <strong>Established:</strong> 2018
            </p>

            <p>
              <strong>Employees:</strong> 40+
            </p>

            <p>
              <strong>Location:</strong> Pune
            </p>

          </div>

          <p style={{ whiteSpace: "pre-line" }}>

            Markstar is an Indian commercial lighting brand primarily distributed through major wholesale electronics hubs including Lohar Chawl in Kalbadevi, Mumbai and Vadodara.

            {"\n"}

            Operating through prominent regional trade partnerships like Mark Enterprises and Bhavya Enterprises, the company focuses on manufacturing and supplying affordable high-intensity electrical products.

            {"\n"}

            The company designs and distributes energy-efficient LED fixtures engineered for long lifespans and high performance.

            {"\n"}

            Their product range includes commercial spot lights, track lights, industrial floodlights, street lighting systems, recessed ceiling lights, and modern architectural illumination solutions for sports infrastructure, warehouses, factories, retail spaces, and residential interiors.

          </p>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default SponsorDetails;