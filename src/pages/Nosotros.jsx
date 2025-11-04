import React from "react";
import "../styles/Nosotros.css";
import aboutImage from "../assets/Nosotros1.jpg"; 

export default function Nosotros() {
  const valores = [
    { titulo: "Innovación", descripcion: "Liderar el sector con creatividad y tecnología de vanguardia." },
    { titulo: "Calidad", descripcion: " Garantizar la excelencia, seguridad y estética, en cada proyecto y obra." },
    { titulo: "Liderazgo", descripcion: "Ser reconocidos como empresa preferida y referente en el desarrollo y construcción de proyectos." },
    { titulo: "Compromiso", descripcion: "Superar las expectativas de nuestros clientes y entregar resultados tangibles y de calidad." },
    { titulo: "Responsabildad", descripcion: "Actuar con etica y profesionalismo, garantizando la seguridad y aportando valor a la comunidad." }
  ];

  return (
    <div className="nosotros">
      {/* Imagen principal */}
      <div className="nosotros-hero">
        <img src={aboutImage} alt="Nosotros" />
        <h1>CONOCE MAS SOBRE NOSOTROS</h1>
      </div>

      {/* Visión y Misión */}
      <section className="vision-mision">
        <div className="vision">
          <h2>Visión</h2>
          <p>
          Ser la empresa líder en el desarrollo de proyectos y construcción, reconocida
por nuestra innovación en la arquitectura e ingeniería, la calidad de cada
obra, y un enfoque integral que abarca desde la edificación privada hasta la
infraestructura pública. Aspiramos a ser el socio preferido en el mercado,
impulsando la transformación del entorno de Durango y el resto del país.
          </p>
        </div>
        <div className="mision">
          <h2>Misión</h2>
          <p>
          Construir sueños y espacios habitables de alta calidad, transformando los
proyectos de nuestros clientes en realidades tangibles. Nos dedicamos a la
ejecución de obras seguras, eficientes y estéticas, utilizando tecnología de
vanguardia y un equipo de profesionales altamente calificado. Nuestro objetivo
es superar las expectativas de nuestros clientes, aportar valor a la comunidad y
construir un futuro más sostenible a través de cada edificación que creamos.
          </p>
        </div>
      </section>

      {/* Valores */}
      <section className="valores">
        <h2>Nuestros Valores</h2>
        <div className="valores-grid">
          {valores.map((valor, index) => (
            <div className="card" key={index}>
              <div className="card-inner">
                <div className="card-front">
                  <h3>{valor.titulo}</h3>
                </div>
                <div className="card-back">
                  <p>{valor.descripcion}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
