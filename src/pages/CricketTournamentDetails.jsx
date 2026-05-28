import "../styles/TournamentDetails.css";
import { useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import cricket from "../images/cricket.jpeg";

function CricketTournamentDetails() {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      <Header />

      <section className="tournament-details">
        {/* Banner */}

        <div className="details-banner">
          <img
            src={cricket}
            alt="Tournament Banner"
            className="details-banner-image"
          />

          <div className="details-overlay"></div>

          <div className="details-content">
            <span className="details-tag">CRICKET TOURNAMENT</span>

            <h1>LESG Premier League 2026</h1>

            <p>Pune • 12 March 2026</p>
          </div>
        </div>

        {/* About Tournament */}

        <div className="details-container">
          <h2>About Tournament</h2>

          <p>
            The LESG Premier League brings together competitive cricket teams
            from across the region for a premium tournament experience with
            professional match management and sports engagement.
          </p>

          {/* Quick Info */}

          <div className="details-grid">
            <div className="info-card">
              <h3>Team Size</h3>
              <p>11 Players</p>
            </div>

            <div className="info-card">
              <h3>Entry Fees</h3>
              <p>₹2500</p>
            </div>

            <div className="info-card">
              <h3>Format</h3>
              <p>T20 Knockout</p>
            </div>
          </div>

          {/* Register Button */}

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

export default CricketTournamentDetails;
