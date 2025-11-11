import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import logo from "../assets/logoar1.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>
      </div>

      {/* HAMBURGUESA */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        &#9776;
      </div>

      {/* ENLACES */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link></li>
        <li><Link to="/nosotros" onClick={() => setMenuOpen(false)}>Nosotros</Link></li>
        <li><Link to="/servicios" onClick={() => setMenuOpen(false)}>Servicios</Link></li>

        {/* DROPDOWN */}
        <li className={`dropdown ${dropdownOpen ? "active" : ""}`}>
          <span
            className="dropdown-title"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Proyectos ▾
          </span>
          <ul className="dropdown-menu">
            {/* <li><Link to="/proyectos/edificios-comerciales" onClick={() => setMenuOpen(false)}>Edificios Comerciales</Link></li> */}
            {/* <li><Link to="/proyectos/edificios-residenciales" onClick={() => setMenuOpen(false)}>Edificios Residenciales</Link></li> */}
            <li><Link to="/proyectos/fraccionamientos" onClick={() => setMenuOpen(false)}>Fraccionamientos</Link></li>
            <li><Link to="/proyectos/remodelaciones" onClick={() => setMenuOpen(false)}>Remodelaciones</Link></li>
          </ul>
        </li>

        <li><Link to="/contacto" onClick={() => setMenuOpen(false)}>Contacto</Link></li>
      </ul>
    </nav>
  );
}
