import React from "react";

function Navbar() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <span className="navbar__logo-icon">🏥</span>
        Healthcare App
      </div>

      <ul className="navbar__menu">
        <li onClick={() => scrollTo("appointments-section")}>
          Appointments
        </li>
        <li onClick={() => scrollTo("doctor-section")}>
          Doctor Overview
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;