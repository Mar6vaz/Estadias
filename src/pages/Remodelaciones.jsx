import React, { useState, useEffect } from "react";
import "../styles/Proyectos.css";
import antes1 from "../assets/Antes.png";
import despues1 from "../assets/Despues.png";
import antes2 from "../assets/Antes2.jpeg";
import despues2 from "../assets/Despues2.jpeg";
import heroRemodel from "../assets/Remodelacion.jpg";

export default function Remodelaciones() {
  // Estado para alternar entre antes y después
  const [mostrarAntes, setMostrarAntes] = useState(true);

  // Cada 4 segundos cambia la imagen
  useEffect(() => {
    const interval = setInterval(() => {
      setMostrarAntes((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="proyecto-page">
      {/* ===== HERO ===== */}
      <section
        className="hero-residencial"
        style={{ backgroundImage: `url(${heroRemodel})` }}
      >
        <h1 className="hero-title">Remodelaciones</h1>
      </section>

      {/* ===== GALERÍA ===== */}
      <section className="proyectos-galeria">
        <h2 className="titulo-principal">Remodelaciones</h2>
        <div className="linea-decorativa"></div>
        <p className="subtitulo">
          Observa cómo transformamos los espacios con nuestras remodelaciones.
        </p>

        <div className="galeria">
          {/* Tarjeta 1 */}
          <div className="card-proyecto">
            <img
              src={mostrarAntes ? antes1 : despues1}
              alt="Remodelación 1"
              className={`fade-image ${mostrarAntes ? "antes" : "despues"}`}
            />
            <h3>Casa Remodelada</h3>
            <p>Transformación completa de interiores y fachada.</p>
          </div>

          {/* Tarjeta 2 */}
          <div className="card-proyecto">
            <img
              src={mostrarAntes ? antes2 : despues2}
              alt="Remodelación 2"
              className={`fade-image ${mostrarAntes ? "antes" : "despues"}`}
            />
            <h3>Remodelación Fachada</h3>
            <p>Nuevo diseño de fachadas.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
