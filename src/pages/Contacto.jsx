import React from "react";
import "../styles/Contacto.css";
import heroContacto from "../assets/Nosotros1.jpg"; // 👈 reemplaza por tu imagen real

export default function Contacto() {
  return (
    <div className="contacto-page">
      {/* ===== HERO ===== */}
      <section
        className="hero-contacto"
        style={{ backgroundImage: `url(${heroContacto})` }}
      >
        <h1 className="hero-title">Contacto</h1>
      </section>

      {/* ===== CONTENIDO ===== */}
      <section className="contacto-container">
        {/* Columna izquierda: mapa + texto */}
        <div className="contacto-info">
          <div className="mapa">
          <iframe 
          title="Ubicacion"
          src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3942.8105074144705!2d-104.6719722!3d24.0346944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDAyJzA0LjkiTiAxMDTCsDQwJzE5LjEiVw!5e1!3m2!1ses-419!2smx!4v1760376208117!5m2!1ses-419!2smx" 
          width="100%" 
          height="300" 
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy">
          </iframe>
          </div>
          <p className="texto-info">
            <p>Arquitectura e Inovaciones de Durango </p>

            <p>Blvd.Felipe Pescador 719C. Col. Zona Centro </p>
            <p>Telefono: 618-224-02-26</p>
            <p>Email: arquitecturaeinnovacionesdedgo@gmail.com</p> 
           
          </p>
        </div>

        {/* Columna derecha: formulario */}
        <form className="form-contacto">
          <label>Nombre</label>
          <input type="text" placeholder="Tu nombre" required />

          <label>Apellido</label>
          <input type="text" placeholder="Tu apellido" required />

          <label>Correo electrónico</label>
          <input type="email" placeholder="ejemplo@correo.com" required />

          <label>¿En qué podemos ayudarte?</label>
          <textarea placeholder="Escribe tu mensaje aquí..." rows="5" required></textarea>

          <button type="submit" className="btn-enviar">Enviar</button>
        </form>
      </section>
    </div>
  );
}
