import "../styles/ElectricalNetwork.css";

import { Link } from "react-router-dom";
import { useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import markstarLogo from "../images/Markstar.png";
import turboLogo from "../images/TurboDigital.png";
import fidolitesLogo from "../images/fidolites.jpg";

function ElectricalNetwork() {
  const [showContactPopup, setShowContactPopup] = useState(false);
  return (
    <>
      <Header />

      <section className="network-page">
        <div className="network-hero">
          <span className="network-tag">LESG NETWORK</span>

          <h1>Electrical & Lighting Network</h1>

          <p>
            Trusted electrical and lighting companies for sports, industrial and
            infrastructure projects.
          </p>
        </div>

        <div className="network-container">
          {/* Card 1 */}

          <div className="network-card">
            <div className="network-card-top">
              <img
                src={markstarLogo}
                alt="Markstar Logo"
                className="company-logo"
              />
              <span className="business-location">Pune</span>
            </div>

            <h3>Markstar Lighting Solutions</h3>

            <p>
              Premium LED flood lighting and stadium lighting solutions for
              sports infrastructure projects.
            </p>

            <div className="business-info">
              <div>
                <span>Established</span>
                <h4>2018</h4>
              </div>

              <div>
                <span>Employees</span>
                <h4>40+</h4>
              </div>

              <div>
                <span>Location</span>
                <h4>Pune</h4>
              </div>
            </div>

            <div className="network-buttons">
              <Link
                to="/company-profile"
                state={{
                  logo: markstarLogo,

                  name: "Markstar Lighting Solutions",

                  description:
                    "Markstar is an Indian commercial lighting brand primarily distributed through major wholesale electronics hubs, including Lohar Chawl in Kalbadevi, Mumbai, and Vadodara. Operating through prominent regional trade partnerships like Mark Enterprises and Bhavya Enterprises, the brand focuses on manufacturing and supplying affordable, high-intensity electrical products. They specialize in heavy-duty commercial builds and modern indoor architectural illumination.\n\n What We Do \nThe company designs, mass-produces, and distributes energy-efficient LED fixtures engineered for long lifespans. They serve three primary market segments:\nCommercial & Retail: Supplying high-lumen, focused spot and track lights for showrooms, retail displays, and offices.\nIndustrial & Outdoor: Engineering weather-protected, high-wattage floodlights and street illumination for open yards, warehouses, and factories.\nResidential Interiors: Producing slim, minimalist recessed and surface-mounted ceiling lights for contemporary homes.\n\nOur Hero Products \nMarkstar LED Flood Lights: Heavy-duty, rectangular outdoor fixtures featuring rugged, IP66-certified waterproof housings to endure severe weather conditions. They are highly popular in high-power 50W and 60W configurations. \nMarkstar LED Profile Lights (LX-570): High-demand architectural linear fixtures featuring an IP65 moisture rating. These custom-length tracks (ranging from 1 to 4 feet) are designed to house seamless LED strips inside premium aluminum casings for modern interior slot lighting.\nMarkstar COB & Track Lights: High-intensity downlights utilizing Chip-on-Board (COB) microchip tech to provide glare-free, highly concentrated beams. These are widely implemented as spotlighting in jewelry showrooms and commercial galleries.\nMarkstar Slim LED Panel Lights: Circular and square surface-mounted ceiling panels known for ultra-thin profiles, uniform light dispersion, and low heat emission.",

                  established: "2018",

                  employees: "40+",

                  location: "Pune",
                }}
                className="view-profile-btn"
              >
                View Profile
              </Link>
              <button
                className="contact-company-btn"
                onClick={() => setShowContactPopup(true)}
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Card 2 */}

          <div className="network-card">
            <div className="network-card-top">
              <img src={turboLogo} alt="Turbo Logo" className="company-logo" />
              <span className="business-location">Pune</span>
            </div>

            <h3>Turbo Electrical Systems</h3>

            <p>
              Industrial electrical infrastructure and smart sports facility
              wiring solutions.
            </p>

            <div className="business-info">
              <div>
                <span>Established</span>
                <h4>2020</h4>
              </div>

              <div>
                <span>Employees</span>
                <h4>25+</h4>
              </div>

              <div>
                <span>Location</span>
                <h4>Pune</h4>
              </div>
            </div>

            <div className="network-buttons">
              <Link
                to="/company-profile"
                state={{
                  logo: turboLogo,

                  name: "Turbo Electrical Systems",

                  description:
                    "Turbo Lights (operating its digital decorative division under the tagline TurboDigital – Lighting Redefined) is a prominent Indian lighting manufacturer established in 2011. Headquartered on Kalbadevi Road in Mumbai, near the historic Edward Theater, the brand has grown from a core LED component maker into a major player in premium residential, commercial, and public sectors. They are trusted suppliers for large Indian public sector undertakings (PSUs) and corporate entities, including SEBI, NSE, SIDBI, and RTI.\n\nWhat We Do \nTurbo specializes in designing, manufacturing, and distributing a wide range of lighting solutions, including:\nCommercial & Corporate: High-end LED fixtures for offices, retail spaces, and hospitality venues.\nPublic Sector & Infrastructure: Large-scale lighting projects for government buildings, public spaces, and infrastructure.\nResidential & Decorative: Stylish and energy-efficient lighting for modern homes and interior design projects.\n\nOur Hero Products \nTurbo LED Panel Lights: Ultra-slim, surface-mounted ceiling panels known for their uniform light distribution and energy efficiency. These are widely used in commercial offices and retail environments.\nTurbo Digital Decorative Lights: A range of stylish indoor fixtures designed for residential and hospitality applications, featuring modern aesthetics and advanced LED technology.\nTurbo Industrial Lighting Solutions: Robust, high-wattage fixtures engineered for industrial environments, including warehouses and factories.",

                  established: "2020",

                  employees: "25+",

                  location: "Mumbai",
                }}
                className="view-profile-btn"
              >
                View Profile
              </Link>
              <button
                className="contact-company-btn"
                onClick={() => setShowContactPopup(true)}
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="network-card">
            <div className="network-card-top">
              <img
                src={fidolitesLogo}
                alt="Fidolites Logo"
                className="company-logo"
              />
              <span className="business-location">Bangalore</span>
            </div>

            <h3>Fidolites Sports Lighting</h3>

            <p>
              Smart LED sports lighting and energy-efficient electrical
              solutions for stadiums and outdoor facilities.
            </p>

            <div className="business-info">
              <div>
                <span>Established</span>
                <h4>2019</h4>
              </div>

              <div>
                <span>Employees</span>
                <h4>35+</h4>
              </div>

              <div>
                <span>Location</span>
                <h4>Bangalore</h4>
              </div>
            </div>

            <div className="network-buttons">
              <Link
                to="/company-profile"
                state={{
                  logo: fidolitesLogo,

                  name: "Fidolites Sports Lighting",

                  description:
                    "Fido Lites (widely marketed as FIDOLITE) is an Indian premium LED lighting manufacturer established in 2007. Based primarily out of the major electrical trading networks in Princess Street, Mumbai, the company specializes in high-performance architectural, B2B commercial, and specialized high-power outdoor setups. They have evolved into a major B2B and retail brand, providing Made in India premium lighting backed by extensive warranties.\n\nWhat We Do \nFidolites focuses on designing, manufacturing, and distributing a wide range of LED lighting solutions, including:\nArchitectural & Interior: Stylish and energy-efficient fixtures for modern homes, offices, and retail spaces.\nCommercial & Industrial: Robust lighting solutions for warehouses, factories, and large commercial projects.\nSports & Outdoor: High-intensity LED floodlights and stadium lighting designed for sports facilities and outdoor venues.\n\nOur Hero Products \nFidolites LED Flood Lights: Heavy-duty outdoor fixtures with high lumen output and IP66-rated waterproof housings, ideal for sports fields and stadiums.\nFidolites Architectural LED Fixtures: A range of stylish indoor lighting solutions designed for residential and commercial applications, featuring modern aesthetics and advanced LED technology.\nFidolites Industrial Lighting Solutions: High-wattage fixtures engineered for industrial environments, providing energy-efficient lighting for warehouses and factories.",

                  established: "2019",

                  employees: "35+",

                  location: "Bangalore",
                }}
                className="view-profile-btn"
              >
                View Profile
              </Link>
              <button
                className="contact-company-btn"
                onClick={() => setShowContactPopup(true)}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {showContactPopup && (
          <div
            className="popup-overlay"
            onClick={() => setShowContactPopup(false)}
          >
            <div
              className="register-popup"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="popup-close"
                onClick={() => setShowContactPopup(false)}
              >
                ×
              </button>

              <h2>Contact Company</h2>

              <form className="register-form">
                <input type="text" placeholder="Full Name" />

                <input type="email" placeholder="Email Address" />

                <input type="text" placeholder="Phone Number" />

                <input type="text" placeholder="Your Requirement" />

                <button type="submit">Send Inquiry</button>
              </form>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default ElectricalNetwork;
