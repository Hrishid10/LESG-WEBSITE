import "../styles/TournamentDetails.css";
import { useState } from "react";

import badminton from "../images/badminton.jpeg";

import Header from "../components/Header";
import Footer from "../components/Footer";

function BadmintonTournamentDetails() {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      <Header />

      <section className="tournament-details">
        <div className="details-banner">
          <img
            src={badminton}
            alt="Badminton Tournament"
            className="details-banner-image"
          />

          <div className="details-overlay"></div>

          <div className="details-content">
            <span className="details-tag">BADMINTON TOURNAMENT</span>

            <h1>LESG Badminton Championship</h1>

            <p>Delhi • 25 May 2026</p>
          </div>
        </div>

        <div className="details-container">
          <h2>About Tournament</h2>

          <p>
            The LESG Badminton Championship offers a premium badminton
            tournament experience for competitive singles and doubles players
            across the region.
          </p>

          <div className="details-grid">
            <div className="info-card">
              <h3>Category</h3>
              <p>Singles & Doubles</p>
            </div>

            <div className="info-card">
              <h3>Entry Fees</h3>
              <p>₹1500</p>
            </div>

            <div className="info-card">
              <h3>Format</h3>
              <p>Knockout</p>
            </div>
          </div>

          <button
            className="register-button"
            onClick={() => setShowPopup(true)}
          >
            Register Now
          </button>
        </div>

        {showPopup && (
          <div className="popup-overlay" onClick={() => setShowPopup(false)}>
            <div
              className="register-popup"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="popup-close"
                onClick={() => setShowPopup(false)}
              >
                ×
              </button>

              <h2>Tournament Registration</h2>

              <form className="register-form">
                <input type="text" placeholder="Team Name" />

                <input type="text" placeholder="Captain Name" />

                <input type="tel" placeholder="Mobile Number" />

                <input type="email" placeholder="Email Address" />

                <button type="submit">Submit Registration</button>
              </form>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default BadmintonTournamentDetails;
