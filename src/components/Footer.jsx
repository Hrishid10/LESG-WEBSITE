import "../styles/Footer.css";
import lesglogo from "../images/lesglogo.jpg";
import { FaInstagram, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Left Side */}

        {/* Left Side */}

        <div className="footer-left">
          <div className="footer-branding">
            <div className="footer-logo">
              <img
                src={lesglogo}
                alt="LESG Logo"
                className="footer-logo-image"
              />
            </div>

            <div className="footer-brand-text">
              <h3>Lightning And Electrical Sports Group</h3>

              <p>Sports • Sourcing • Social Community</p>
            </div>
          </div>

          <p className="footer-description">
            LESG connects sports communities, sourcing networks, sponsors, and
            social engagement initiatives through one powerful digital
            ecosystem.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/lesgindia/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.youtube.com/@lesgindia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
        {/* Right Side */}

        <div className="footer-contact">
          <h4>Contact</h4>

          <p>info@lesgplatform.com</p>

          <a href="#" className="footer-button">
            Connect With LESG
          </a>
        </div>
      </div>

      {/* Bottom */}

      <div className="footer-bottom">
        <p>© 2026 LESG Platform. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
