import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Summarizer from "./pages/Summarizer";


import Dashboard from "./pages/Dashboard";
import Analyze from "./pages/Analyze";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* BEAUTIFUL CENTERED HEADER */}
        <header className="app-header">
          <h1 className="app-title">Smart News Analyzer</h1>

          <nav className="app-nav">
            <NavLink 
              to="/" 
              end
              className="nav-btn"
            >

              

              Dashboard
            </NavLink>

            <NavLink 
              to="/analyze" 
              className="nav-btn"
            >
              Analyze News
            </NavLink>
          </nav>
        </header>

        {/* ROUTES */}
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/summarizer" element={<Summarizer />} />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
