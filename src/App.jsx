import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import Nosotros from "./pages/Nosotros";
import Servicios from "./pages/Servicios";
import Contacto from "./pages/Contacto";

// ✅ Subpáginas de proyectos
// import EdificiosComerciales from "./pages/EdificiosComerciales";
// import EdificiosResidenciales from "./pages/EdificiosResidenciales";
import Fraccionamientos from "./pages/Fraccionamientos";
import Remodelaciones from "./pages/Remodelaciones";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
        {/* ✅ Subrutas de proyectos */}
        {/* <Route path="/proyectos/edificios-comerciales" element={<EdificiosComerciales />} />
        <Route path="/proyectos/edificios-residenciales" element={<EdificiosResidenciales />} /> */}
        <Route path="/proyectos/fraccionamientos" element={<Fraccionamientos />} />
        <Route path="/proyectos/remodelaciones" element={<Remodelaciones />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
