import "../styles/TournamentDetails.css";
import { useState } from "react";

import football from "../images/football.jpeg";

import Header from "../components/Header";
import Footer from "../components/Footer";

function FootballTournamentDetails() {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      <Header />

      <section className="tournament-details">
        <div className="details-banner">
          <img
            src={football}
            alt="Football Tournament"
            className="details-banner-image"
          />

          <div className="details-overlay"></div>

          <div className="details-content">
            <span className="details-tag">FOOTBALL TOURNAMENT</span>

            <h1>LESG Football Cup 2026</h1>

            <p>Mumbai • 18 April 2026</p>
          </div>
        </div>

        <div className="details-container">
          <h2>About Tournament</h2>

          <p>
            The National Football Cup is a competitive football tournament
            bringing together professional and emerging teams for an exciting
            championship experience.
          </p>

          <div className="details-grid">
            <div className="info-card">
              <h3>Team Size</h3>
              <p>11 Players</p>
            </div>

            <div className="info-card">
              <h3>Entry Fees</h3>
              <p>₹3000</p>
            </div>

            <div className="info-card">
              <h3>Format</h3>
              <p>League + Knockout</p>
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

export default FootballTournamentDetails;
