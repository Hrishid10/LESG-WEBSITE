import { useState } from "react";

import { TournamentContext } from "./TournamentContext";

import cricket from "../images/cricket.jpeg";
import football from "../images/football.jpeg";
import badminton from "../images/badminton.jpeg";

function TournamentProvider({ children }) {

  const [tournaments, setTournaments] = useState([

    {
      id: 1,
      title: "LESG Premier League",
      sport: "CRICKET",
      location: "Pune",
      image: cricket,
      link: "/tournament/cricket",
    },

    {
      id: 2,
      title: "National Football Cup",
      sport: "FOOTBALL",
      location: "Mumbai",
      image: football,
      link: "/tournament/football",
    },

    {
      id: 3,
      title: "LESG Badminton Championship",
      sport: "BADMINTON",
      location: "Delhi",
      image: badminton,
      link: "/tournament/badminton",
    },

  ]);

  return (

    <TournamentContext.Provider
      value={{
        tournaments,
        setTournaments,
      }}
    >

      {children}

    </TournamentContext.Provider>

  );
}

export default TournamentProvider;