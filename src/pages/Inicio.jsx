import React from "react";
import "../styles/Inicio.css";
import hero from "../assets/Inicio2.jpg";
import Footer from "../components/Footer";
import { FaUserCircle } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Inicio() {
  const navigate = useNavigate();

  const irAlLogin = () => {
    navigate("/login");
  };

  return (
    <div className="inicio">
      {/* Imagen principal */}
      <div className="hero">
        <img src={hero} alt="Imagen principal" className="hero-image" />

        {/* Texto animado */}
        <div className="hero-text">
          <h1>Arquitectura e Innovaciones de Durango</h1>
        </div>
      </div>

      {/* Sección Quiénes Somos */}
      <section className="quienes-somos">
        <h2>¿Quiénes Somos?</h2>
        <p>
          Somos una empresa constructora comprometida con la innovación y la calidad. 
          Desarrollamos proyectos de fraccionamientos, edificios y espacios que mejoran 
          la vida de las personas, siempre con responsabilidad y experiencia.
        </p>
      </section>

      {/* Sección Testimonios */}
      <section className="testimonios">
        <h2>Lo que dicen nuestros clientes</h2>
        <div className="testimonios-grid">
          <div className="card">
            <FaUserCircle className="icono-persona" />
            <p>“Excelente servicio, muy profesionales y responsables en cada detalle del proyecto.”</p>
            <h4>- Juan Pérez</h4>
          </div>

          <div className="card">
            <FaUserCircle className="icono-persona" />
            <p>“Me entregaron mi casa antes de lo previsto y con una calidad increíble. ¡Recomendados!”</p>
            <h4>- María Rodarte</h4>
          </div>

          <div className="card">
            <FaUserCircle className="icono-persona" />
            <p>“Un equipo que escucha y entiende las necesidades del cliente. Estoy muy satisfecho.”</p>
            <h4>- Carlos Ortiz</h4>
          </div>
        </div>
      </section>

      {/* ===== BURBUJA DE WHATSAPP ===== */}
      <a
        href="https://wa.me/6182240226?text=¡Hola!%20Estoy%20interesado%20en%20sus%20servicios."
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp className="whatsapp-icon" />
      </a>

      {/* ===== FRASE PEQUEÑA COMO BOTÓN ===== */}
      <p className="frase-login" onClick={irAlLogin}>
        Arquitectura
      </p>

   
    </div>
  );
}
