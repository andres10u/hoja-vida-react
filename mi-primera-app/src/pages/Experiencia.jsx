
import "../styles/App.css";
import { Link } from "react-router-dom";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";

import empresaMetalica from "../assets/empresa-metalica.jpg.png";

function Experiencia() {
  return (
    <div className="pagina">
      <Header />

      <main className="contenido-experiencia">
        <h1>Experiencia</h1>

        <div className="tarjeta-experiencia">
          <div className="logo-empresa">
            <img
              src={empresaMetalica}
              alt="Empresa de fabricación de llaveros metálicos"
            />
          </div>

          <div className="info-experiencia">
            <h3>Auxiliar de Fabricación</h3>
            <p><strong>Empresa:</strong> Metalvix</p>
            <p><strong>Actividad:</strong> Fabricación de llaveros metálicos</p>
            <p><strong>Periodo:</strong> 2024 - 2025</p>
          </div>
        </div>
      </main>

      <div className="boton-centro">
        <Link to="/" className="inicio">
          Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default Experiencia;

