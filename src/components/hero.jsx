import "../styles/Hero.css";

import heroVideo from "../videos/Lightcoming.mp4";

function Hero() {
  return (
    <section className="hero">
      {/* Background Video */}

      <video autoPlay loop muted playsInline className="hero-video">
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Overlay */}

      <div className="hero-overlay"></div>

      {/* Glow Effects */}

      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      {/* Content */}

      <div className="hero-container">
        <div className="hero-left">
          <span className="hero-tag">NEXT GEN SPORTS COMMUNITY</span>

          <h1>Connecting Sports, Business & Community Through One Platform</h1>

          <p>
            LESG brings together tournaments, sourcing opportunities and social
            engagement into one powerful ecosystem.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Platform</button>

            <button
              className="secondary-btn"
              onClick={() => {
                document
                  .getElementById("sports")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Tournaments
            </button>
          </div>

          {/* Stats */}

          <div className="hero-stats">
            <div>
              <h3>360+</h3>
              <span>Active Players</span>
            </div>

            <div>
              <h3>120+</h3>
              <span>Tournaments</span>
            </div>

            <div>
              <h3>25+</h3>
              <span>Community Drives</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
