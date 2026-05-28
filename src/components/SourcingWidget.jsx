import "../styles/SourcingWidget.css";
import { Link } from "react-router-dom";

import floodlights from "../images/all lights/floodlights.jpg";
import smartlights from "../images/all lights/smartlights.jpg";
import highmast from "../images/all lights/highmast.jpg";
import motionSensor from "../images/all lights/motionSensor.jpg";
import focus from "../images/all lights/focus.jpg";
import wiring from "../images/all lights/wiring.jpg";

function SourcingWidget() {
  return (
    <section className="sourcing-widget">
      <div className="section-header">
        
        <Link to="/electrical-network" className="section-tag">
          SOURCING NETWORK
        </Link>

        <h2>Sourcing Widget</h2>

        <p>Find sports-related requirements and connect easily.</p>
      </div>

      {/* Requirement Cards */}

      <div className="requirements-container">
        {/* Card 1 */}

        <div className="requirement-card">
          <div className="requirement-image-box">
            <img
              src={floodlights}
              alt="Flood Lights"
              className="requirement-image"
            />
          </div>

          <div className="card-top">
            <span className="category-tag">Lighting</span>

            <span className="location">Pune</span>
          </div>

          <h3>LED Flood Lights for Cricket Stadium</h3>

          <p>
            Looking for premium LED flood lights installation for night
            tournament matches.
          </p>

          <Link to="/contact-details" className="contact-button">
            Contact Us
          </Link>
        </div>

        {/* Card 2 */}

        <div className="requirement-card">
          <div className="requirement-image-box">
            <img
              src={smartlights}
              alt="Sound System"
              className="requirement-image"
            />
          </div>

          <div className="card-top">
            <span className="category-tag">Audio</span>

            <span className="location">Mumbai</span>
          </div>

          <h3>Smart Stadium Lighting System</h3>

          <p>
            Looking for smart LED lighting systems with automated control for
            sports arenas.
          </p>

          <Link to="/contact-details" className="contact-button">
            Contact Us
          </Link>
        </div>

        {/* Card 3 */}

        <div className="requirement-card">
          <div className="requirement-image-box">
            <img
              src={wiring}
              alt="Electrical Wiring"
              className="requirement-image"
            />
          </div>

          <div className="card-top">
            <span className="category-tag">Infrastructure</span>

            <span className="location">Delhi</span>
          </div>

          <h3>Electrical Wiring for Sports Turf</h3>

          <p>
            Searching for electrical wiring setup and maintenance for sports
            grounds.
          </p>

          <Link to="/contact-details" className="contact-button">
            Contact Us
          </Link>
        </div>

        {/* Card 4 */}

        <div className="requirement-card">
          <div className="requirement-image-box">
            <img
              src={highmast}
              alt="High Mast Lights"
              className="requirement-image"
            />
          </div>

          <div className="card-top">
            <span className="category-tag">Lighting</span>

            <span className="location">Bangalore</span>
          </div>

          <h3>High Mast Lights Required</h3>

          <p>
            Looking for high mast lighting solutions for outdoor sports
            facilities.
          </p>

          <Link to="/contact-details" className="contact-button">
            Contact Us
          </Link>
        </div>

        {/* Card 5 */}

        <div className="requirement-card">
          <div className="requirement-image-box">
            <img
              src={focus}
              alt="Generator Setup"
              className="requirement-image"
            />
          </div>

          <div className="card-top">
            <span className="category-tag">Power Supply</span>

            <span className="location">Hyderabad</span>
          </div>

          <h3>Sports Ground Focus Lighting Installation</h3>

          <p>
            Need high-performance focus lighting installation for outdoor sports
            grounds.
          </p>

          <Link to="/contact-details" className="contact-button">
            Contact Us
          </Link>
        </div>

        {/* Card 6 */}

        <div className="requirement-card">
          <div className="requirement-image-box">
            <img
              src={motionSensor}
              alt="Motion Sensor"
              className="requirement-image"
            />
          </div>

          <div className="card-top">
            <span className="category-tag">Display</span>

            <span className="location">Chennai</span>
          </div>

          <h3>Motion Sensor Sports Lighting System</h3>

          <p>
            Looking for motion sensor lighting solutions for smart and
            energy-efficient sports facilities.
          </p>

          <Link to="/contact-details" className="contact-button">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Posting Form */}
      {/*
      <div className="posting-form">

        <h3>
          Post Your Requirement
        </h3>

        <input
          type="text"
          placeholder="Requirement Title"
        />

        <input
          type="text"
          placeholder="Location"
        />

        <textarea
          placeholder="Requirement Description"
        ></textarea>

        <button>
          Submit Requirement
        </button>

      </div>
      */}
    </section>
  );
}

export default SourcingWidget;
