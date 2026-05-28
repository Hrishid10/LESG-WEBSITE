import "../styles/SocialWidget.css";

import { Link } from "react-router-dom";
import { useState } from "react";

import markstar from "../images/Markstar.png";
import fidolites from "../images/fidolites.jpg";
import turboDigital from "../images/TurboDigital.png";
import blooddonation from "../images/blooddonation.jpg";
import blanketdonation from "../images/blanketdonation.jpg";
import volunteerprogram from "../images/volunteerprogram.jpg";

function SocialWidget() {
  const [showPopup, setShowPopup] = useState(false);

  const [popupTitle, setPopupTitle] = useState("");
  return (
    <section className="social-widget">
      {/* Section Header */}

      <div className="social-header">
        <span className="social-tag">COMMUNITY NETWORK</span>

        <h2>Social Ecosystem</h2>

        <p>
          Connect with community initiatives, awareness drives, sponsors, and
          social engagement activities through LESG.
        </p>
      </div>

      {/* Campaign Cards */}
      <div className="section-box">
        <h3 className="sub-section-title">Community Highlights</h3>
        <div className="campaigns-container">
          <div className="campaign-card">
            <div className="community-image-box">
              <img
                src={blooddonation}
                alt="Blood Donation"
                className="community-image"
              />
            </div>

            <h3>Blood Donation Drive</h3>

            <p>
              Join our blood donation awareness campaign and help save lives
              through community support.
            </p>

            <button
              onClick={() => {
                setShowPopup(true);
                setPopupTitle("Blood Donation Drive");
              }}
            >
              Join Drive
            </button>
          </div>

          {/* Card 2 */}

          <div className="campaign-card">
            <div className="community-image-box">
              <img
                src={blanketdonation}
                alt="Blanket Donation"
                className="community-image"
              />
            </div>

            <h3>Blanket Donation Campaign</h3>

            <p>
              Support underprivileged families by donating blankets and winter
              essentials during the cold season.
            </p>

            <button
              onClick={() => {
                setShowPopup(true);
                setPopupTitle("Blanket Donation Campaign");
              }}
            >
              Participate
            </button>
          </div>

          {/* Card 3 */}

          <div className="campaign-card">
            <div className="community-image-box">
              <img
                src={volunteerprogram}
                alt="Volunteer Program"
                className="community-image"
              />
            </div>

            <h3>Community Volunteer Program</h3>

            <p>
              Become a volunteer and contribute to social engagement activities
              and awareness programs.
            </p>

            <button
              onClick={() => {
                setShowPopup(true);
                setPopupTitle("Community Volunteer Program");
              }}
            >
              Volunteer
            </button>
          </div>
        </div>
      </div>

      <div className="sponsor-section">
        <div className="section-box">
          <h3 className="sub-section-title">Sponsors</h3>

          <div className="campaigns-container">
            <div className="campaign-card sponsor-card">
              <div className="sponsor-header">
                <img src={markstar} alt="Markstar" className="sponsor-logo" />

                <div className="sponsor-info">
                  <h3>Markstar Lighting Solution</h3>
                </div>
              </div>

              <p className="sponsor-description">
                Proud sponsor supporting LESG community engagement and social
                initiatives.
              </p>

              <Link to="/sponsor/markstar" className="sponsor-link">
                View Sponsor
              </Link>
            </div>

            <div className="campaign-card sponsor-card">
              <div className="sponsor-header">
                <img src={fidolites} alt="Fidolites" className="sponsor-logo" />

                <div className="sponsor-info">
                  <h3>Fidolites</h3>
                </div>
              </div>

              <p className="sponsor-description">
                Supporting LESG through innovative business and community
                partnerships.
              </p>

              <Link to="/sponsor/fidolites" className="sponsor-link">
                View Sponsor
              </Link>
            </div>

            <div className="campaign-card sponsor-card">
              <div className="sponsor-header">
                <img
                  src={turboDigital}
                  alt="Turbo Digital"
                  className="sponsor-logo"
                />

                <div className="sponsor-info">
                  <h3>Turbo Digital</h3>
                </div>
              </div>

              <p className="sponsor-description">
                Digital solutions partner helping support LESG platform
                initiatives.
              </p>

              <Link to="/sponsor/turbo-digital" className="sponsor-link">
                View Sponsor
              </Link>
            </div>
          </div>
        </div>
      </div>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="register-popup" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setShowPopup(false)}>
              ×
            </button>

            <h2>{popupTitle}</h2>

            <form className="register-form">
              <input type="text" placeholder="Full Name" />

              <input type="email" placeholder="Email Address" />

              <input type="text" placeholder="Phone Number" />

              <input type="text" placeholder="Your Message" />

              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default SocialWidget;
