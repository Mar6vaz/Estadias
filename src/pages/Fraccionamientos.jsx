import React from "react";
import "../styles/Proyectos.css";
import fracc1 from "../assets/edificio1.jpg";
import fracc2 from "../assets/edificio2.jpg";
import fracc3 from "../assets/edificio3.jpg";
import heroFracc from "../assets/constructora.jpg"; // 👈 Imagen principal diferente para esta página

export default function Fraccionamientos() {
  return (
    <div className="proyecto-page">
      {/* ====== HERO ====== */}
      <section
        className="hero-residencial"
        style={{
          backgroundImage: `url(${heroFracc})`, // 👈 Imagen personalizada del hero
        }}
      >
        <h1 className="hero-title">Fraccionamientos</h1>
      </section>

      {/* ====== GALERÍA ====== */}
      <section className="proyectos-galeria">
        <h2 className="titulo-principal">Nuestros Fraccionamientos</h2>
        <div className="linea-decorativa"></div>
        <p className="subtitulo">
          Diseñamos comunidades completas, seguras y armoniosas.
        </p>

        <div className="galeria">
          <div className="card-proyecto">
            <img src={fracc1} alt="Fraccionamiento 1" />
            <h3>Fracc. Jardines del Lago</h3>
            <p>Casas modernas con amplias áreas verdes y acceso controlado.</p>
          </div>

          <div className="card-proyecto">
            <img src={fracc2} alt="Fraccionamiento 2" />
            <h3>Fracc. Los Olivos</h3>
            <p>Un desarrollo urbano con diseño ecológico y vialidades amplias.</p>
          </div>

          <div className="card-proyecto">
            <img src={fracc3} alt="Fraccionamiento 3" />
            <h3>Fracc. Villas del Sol</h3>
            <p>Espacios familiares diseñados para el confort y la seguridad.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
