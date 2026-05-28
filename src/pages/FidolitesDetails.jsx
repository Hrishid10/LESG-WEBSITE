import Header from "../components/Header";
import Footer from "../components/Footer";

import fidolites from "../images/fidolites.jpg";

import "../styles/SponsorDetails.css";

function SponsorDetails() {
  return (
    <>
      <Header />

      <section className="sponsor-details">

        <div className="sponsor-container">

          <img
            src={fidolites}
            alt="Fidolites"
            className="details-logo"
          />

          <h1>
            Fidolites
          </h1>

          <div className="company-meta">

            <p>
              <strong>Established:</strong> 2019
            </p>

            <p>
              <strong>Employees:</strong> 35+
            </p>

            <p>
              <strong>Location:</strong> Bangalore
            </p>

          </div>

          <p style={{ whiteSpace: "pre-line" }}>

            Fidolites is an Indian premium LED lighting manufacturer focused on architectural, commercial, industrial, and sports lighting solutions.

            {"\n"}

            The company designs and distributes high-performance lighting systems including flood lights, stadium illumination systems, industrial fixtures, and modern interior lighting products.

            {"\n"}

            Fidolites supports sports venues, commercial buildings, warehouses, factories, and infrastructure projects with energy-efficient and durable lighting technology.

            {"\n"}

            Their lighting systems are engineered for high brightness, low power consumption, long lifespan, and modern architectural aesthetics suitable for large-scale professional applications.

          </p>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default SponsorDetails;