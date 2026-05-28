import "../styles/SportsWidget.css";
import { Link } from "react-router-dom";

import { useState, useContext } from "react";

import { TournamentContext } from "../context/TournamentContext";

import cricket from "../images/cricket.jpeg";
import football from "../images/football.jpeg";
import badminton from "../images/badminton.jpeg";

function SportsWidget() {
  const { tournaments, setTournaments } = useContext(TournamentContext);

  const [formData, setFormData] = useState({
    sport: "",
    title: "",
    season: "",
    location: "",
    image: null,
  });

  const [editId, setEditId] = useState(null);

  const [showTournamentPopup, setShowTournamentPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFormData({
        ...formData,
        image: URL.createObjectURL(file),
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setTournaments(
        tournaments.map((item) =>
          item.id === editId
            ? {
                ...item,

                sport: formData.sport,

                title: formData.title,

                season: formData.season,

                location: formData.location,

                image: formData.image,
              }
            : item,
        ),
      );
    } else {
      const newTournament = {
        id: Date.now(),

        sport: formData.sport,

        title: formData.title,

        season: formData.season,

        location: formData.location,

        image: formData.image,
      };

      setTournaments([...tournaments, newTournament]);
    }

    setShowTournamentPopup(false);

    setEditId(null);

    setFormData({
      sport: "",

      title: "",

      season: "",

      location: "",

      image: null,
    });
  };

  return (
    <section className="sports-widget" id="sports">
      {/* Section Header */}

      <div className="sports-header">
        <span className="sports-tag">SPORTS EVENTS</span>

        <h2>Upcoming Sports Tournaments</h2>

        <p>
          Discover premium tournaments, leagues and official sports events
          through the LESG platform.
        </p>

        <button
          className="create-tournament-btn"
          onClick={() => setShowTournamentPopup(true)}
        >
          Create Tournament
        </button>
      </div>

      {/* Sports Cards */}

      <div className="sports-container">
        {/* Cricket */}

        <div className="sports-card">
          <img
            src={cricket}
            alt="Cricket Tournament"
            className="sports-image"
          />

          <div className="sports-overlay"></div>

          <div className="sports-content">
            <span className="sports-badge">CRICKET</span>

            <h3>LESG Premier League</h3>

            <p>Season 2026 • Pune</p>

            <Link to="/tournament/cricket">Know More</Link>
          </div>
        </div>

        {/* Football */}

        <div className="sports-card">
          <img
            src={football}
            alt="Football Tournament"
            className="sports-image"
          />

          <div className="sports-overlay"></div>

          <div className="sports-content">
            <span className="sports-badge">FOOTBALL</span>

            <h3>LESG Football Cup</h3>

            <p>Season 2026 • Mumbai</p>

            <Link to="/tournament/football">Know More</Link>
          </div>
        </div>

        {/* Badminton */}

        <div className="sports-card">
          <img
            src={badminton}
            alt="Badminton Tournament"
            className="sports-image"
          />

          <div className="sports-overlay"></div>

          <div className="sports-content">
            <span className="sports-badge">BADMINTON</span>

            <h3>LESG Badminton Championship</h3>

            <p>Season 2026 • Delhi</p>

            <Link to="/tournament/badminton">Know More</Link>
          </div>
        </div>
        {/* Dynamic Tournament Cards */}

        {tournaments.slice(3).map((tournament) => (
          <div className="sports-card" key={tournament.id}>
            <img
              src={tournament.image}
              alt={tournament.title}
              className="sports-image"
            />

            <div className="sports-overlay"></div>

            <div className="sports-content">
              <span className="sports-badge">{tournament.sport}</span>

              <h3>{tournament.title}</h3>

              <p>
                Season {tournament.season} • {tournament.location}
              </p>

              <Link
                to="/tournament/dynamic"
                state={tournament}
                className="dynamic-know-more-btn"
              >
                Know More
              </Link>

              <div className="tournament-actions">
                <button
                  className="edit-btn"
                  onClick={() => {
                    setShowTournamentPopup(true);

                    setEditId(tournament.id);

                    setFormData({
                      sport: tournament.sport,

                      title: tournament.title,

                      season: tournament.season,

                      location: tournament.location,

                      image: tournament.image,
                    });
                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    setTournaments(
                      tournaments.filter((item) => item.id !== tournament.id),
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showTournamentPopup && (
        <div
          className="popup-overlay"
          onClick={() => setShowTournamentPopup(false)}
        >
          <div className="register-popup" onClick={(e) => e.stopPropagation()}>
            <button
              className="popup-close"
              onClick={() => setShowTournamentPopup(false)}
            >
              ×
            </button>

            <h2>Create Tournament</h2>

            <form className="register-form" onSubmit={handleSubmit}>
              <input type="file" onChange={handleImageChange} />

              <input
                type="text"
                name="sport"
                placeholder="Sport Badge"
                value={formData.sport}
                onChange={handleChange}
              />

              <input
                type="text"
                name="title"
                placeholder="Tournament Title"
                value={formData.title}
                onChange={handleChange}
              />

              <input
                type="text"
                name="season"
                placeholder="Season"
                value={formData.season}
                onChange={handleChange}
              />

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />

              <button type="submit">
                {editId ? "Update Tournament" : "Create Tournament"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default SportsWidget;
