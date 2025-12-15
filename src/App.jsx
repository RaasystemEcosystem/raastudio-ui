import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Footer from "./components/Footer.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import MusicStudio from "./pages/MusicStudio.jsx";
import FilmStudio from "./pages/FilmStudio.jsx";
import Marketplace from "./pages/Marketplace.jsx";
import Analytics from "./pages/Analytics.jsx";
import Raaswallet from "./pages/Raaswallet.jsx";
import Settings from "./pages/Settings.jsx";

import "./styles/global.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />

        <div className="layout">
          <Sidebar />

          <div className="main-wrapper">
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/music" element={<MusicStudio />} />
                <Route path="/film" element={<FilmStudio />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/raaswallet" element={<Raaswallet />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
