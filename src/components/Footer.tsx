import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Construcciones e Innovaciones de Durango. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
