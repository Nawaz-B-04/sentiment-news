import React from "react";

const Navbar = ({ ministries, selectedMinistry, onSelect }) => {
  return (
   <nav className="navbar-container ministry-sticky">


      {/* All Button */}
      <button
        onClick={() => onSelect("All")}
        className={
          selectedMinistry === "All" ? "navbar-btn active" : "navbar-btn"
        }
      >
        All
      </button>

      {/* Dynamic Ministries */}
      {ministries.map((m, i) => (
        <button
          key={i}
          onClick={() => onSelect(m)}
          className={
            selectedMinistry === m ? "navbar-btn active" : "navbar-btn"
          }
        >
          {m}
        </button>
      ))}
    </nav>
  );
};

export default Navbar;

//<nav className="navbar-container navbar-sticky">
