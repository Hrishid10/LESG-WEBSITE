import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";

/* Sponsor Pages */

import MarkstarDetails from "./pages/MarkstarDetails";
import FidolitesDetails from "./pages/FidolitesDetails";
import TurboDigitalDetails from "./pages/TurboDigitalDetails";
import ContactDetails from "./pages/ContactDetails";
import CricketTournamentDetails from "./pages/CricketTournamentDetails";
import FootballTournamentDetails from "./pages/FootballTournamentDetails";
import BadmintonTournamentDetails from "./pages/BadmintonTournamentDetails";
import TournamentProvider from "./context/TournamentProvider";
import DynamicTournamentDetails from "./pages/DynamicTournamentDetails";
import ElectricalNetwork from "./pages/ElectricalNetwork";
import CompanyProfile from "./pages/CompanyProfile";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/hrishi/LESG-WEBSITE">
      <TournamentProvider>
        <Routes>
          {/* Home */}

          <Route path="/" element={<App />} />

          {/* Sponsor Pages */}

          <Route path="/sponsor/markstar" element={<MarkstarDetails />} />

          <Route path="/sponsor/fidolites" element={<FidolitesDetails />} />

          <Route
            path="/sponsor/turbo-digital"
            element={<TurboDigitalDetails />}
          />

          <Route path="/contact-details" element={<ContactDetails />} />

          <Route
            path="/tournament/cricket"
            element={<CricketTournamentDetails />}
          />

          <Route
            path="/tournament/football"
            element={<FootballTournamentDetails />}
          />

          <Route
            path="/tournament/badminton"
            element={<BadmintonTournamentDetails />}
          />

          <Route
            path="/tournament/dynamic"
            element={<DynamicTournamentDetails />}
          />

          <Route path="/electrical-network" element={<ElectricalNetwork />} />

          <Route path="/company-profile" element={<CompanyProfile />} />
        </Routes>
      </TournamentProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
