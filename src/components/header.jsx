import "../styles/Header.css";
import lesglogo from "../images/lesglogo.jpg";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="branding">
        <div className="logo">
          <img src={lesglogo} alt="LESG Logo" className="logo-image" />
        </div>

        <div className="brand-text">
          <h2>Lightning And Electrical Sports Group</h2>
        </div>
      </Link>
      <div className="header-light-wire"></div>

      <div className="header-light"></div>

      <div className="header-light-glow"></div>
    </header>
  );
}

export default Header;
