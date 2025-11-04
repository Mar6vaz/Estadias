import React from "react";
import "../styles/Servicios.css";
import serviciosHero from "../assets/constructora.jpg";

// Importamos íconos desde react-icons
import { FaProjectDiagram, FaBuilding, FaTools } from "react-icons/fa";

export default function Servicios() {
  return (
    <section className="servicios">
      {/* Hero */}
      <div className="servicios-hero">
        <img src={serviciosHero} alt="Imagen de servicios" />
        <h1>CONOCE NUESTROS SERVICIOS</h1>
      </div>

      {/* Introducción */}
      <div className="servicios-intro">
        <h2>Realizamos todo tipo de construcciones</h2>
        <p>
          Ofrecemos soluciones integrales en diseño, construcción, gestión de
          proyectos y servicios complementarios, garantizando calidad, seguridad
          y eficiencia en cada obra.
        </p>
      </div>

      {/* Grid de Servicios */}
      <div className="servicios-grid">
        {/* Desarrollo y Gestión de Proyectos */}
        <div className="servicio-card">
          <h3>
            <FaProjectDiagram className="icono-servicio" />
            Desarrollo y Gestión de Proyectos
          </h3>
          <ul>
            <li>
              <strong>Diseño Arquitectónico de Vanguardia:</strong> Propuestas conceptuales, anteproyectos y proyectos ejecutivos.
            </li>
            <li>
              <strong>Ingeniería Estructural:</strong> Diseño y cálculo de estructuras seguras.
            </li>
            <li>
              <strong>Gerencia y Planificación de Proyectos:</strong> Administración integral, control de costos y tiempos.
            </li>
          </ul>
        </div>

        {/* Construcción y Ejecución de Obra */}
        <div className="servicio-card">
          <h3>
            <FaBuilding className="icono-servicio" />
            Construcción y Ejecución de Obra
          </h3>
          <ul>
            <li>
              <strong>Edificación Residencial:</strong> Vivienda unifamiliar, interés social e INFONAVIT.
            </li>
            <li>
              <strong>Edificación Comercial e Industrial:</strong> Construcción de locales y oficinas.
            </li>
            <li>
              <strong>Remodelación y Mantenimiento:</strong> Modernización de espacios existentes.
            </li>
            <li>
              <strong>Infraestructura Pública:</strong> Desarrollo y construcción de obras para la
transformación del entorno, como:
Urbanización (calles, banquetas, alumbrado público).
Instalaciones deportivas y culturales.
Infraestructura de servicios básicos (agua potable, alcantarillado).
            </li>
          </ul>
        </div>

        {/* Servicios Complementarios */}
        <div className="servicio-card">
          <h3>
            <FaTools className="icono-servicio" />
            Servicios Complementarios
          </h3>
          <ul>
            <li>
              <strong>Control de Calidad y Supervisión:</strong> Inspección detallada del proceso constructivo.
            </li>
            <li>
              <strong>Presupuestos y Costos:</strong> Análisis de precios unitarios y presupuestos detallados.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
