import "../styles/TournamentDetails.css";

import { useLocation } from "react-router-dom";

import { useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

function DynamicTournamentDetails() {
  const location = useLocation();

  const tournament = location.state;

  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <Header />

      <section className="tournament-details">
        <div className="details-banner">
          <img
            src={tournament.image}
            alt={tournament.title}
            className="details-banner-image"
          />

          <div className="details-overlay"></div>

          <div className="details-content">
            <span className="details-tag">{tournament.sport}</span>

            <h1>{tournament.title}</h1>

            <p>
              {tournament.season} • {tournament.location}
            </p>
          </div>
        </div>

        <div className="details-container">
          <h2>About Tournament</h2>

          <p>
            This tournament was created through the LESG Tournament Management
            System for sports community engagement and competitive events.
          </p>

          <div className="details-grid">
            <div className="info-card">
              <h3>Sport</h3>
              <p>{tournament.sport}</p>
            </div>

            <div className="info-card">
              <h3>Season</h3>
              <p>{tournament.season}</p>
            </div>

            <div className="info-card">
              <h3>Location</h3>
              <p>{tournament.location}</p>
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
                <input type="text" placeholder="Full Name" />

                <input type="email" placeholder="Email Address" />

                <input type="text" placeholder="Team Name" />

                <input type="text" placeholder="Phone Number" />

                <button type="submit">Register Now</button>
              </form>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default DynamicTournamentDetails;
