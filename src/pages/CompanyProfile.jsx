import "../styles/SponsorDetails.css";

import { useLocation } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

function CompanyProfile() {
  const location = useLocation();

  const company = location.state;

  return (
    <>
      <Header />

      <section className="sponsor-details">
        <div className="sponsor-container">
          <img src={company.logo} alt={company.name} className="details-logo" />

          <h1>{company.name}</h1>

          <div className="company-meta">
            <p>
              <strong>Established:</strong> {company.established}
            </p>

            <p>
              <strong>Employees:</strong> {company.employees}
            </p>

            <p>
              <strong>Location:</strong> {company.location}
            </p>
          </div>

          <div className="company-about">
            <h3>About Company</h3>
            <p style={{ whiteSpace: "pre-line" }}>{company.description}</p>
            <p>{company.about}</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default CompanyProfile;
