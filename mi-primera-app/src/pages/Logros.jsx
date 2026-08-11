import "../styles/App.css";
import { Link } from "react-router-dom";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";

import bachiller from "../assets/bachiller.jpg";
import tecnico from "../assets/tecnico.jpg";
import tecnologo from "../assets/tecnologo.jpg";
import graduarme from "../assets/graduarme.jpg";

function Logros() {
  return (
    <div className="pagina">

      <Header />

      <main className="contenido-logros">

        <h1>Logros</h1>

        {/* Bachiller */}
        <div className="tarjeta-logro">
          <div className="foto-logro">
            <img
              src={bachiller}
              alt="Bachiller Académico"
            />
          </div>

          <div className="info-logro">
            <h3>Bachiller Académico</h3>
            <p>Institución: Colegio Integrado de Soacha</p>
            <p>Año: 2019</p>
          </div>
        </div>

        {/* Graduación */}
        <div className="tarjeta-logro">
          <div className="foto-logro">
            <img
              src={graduarme}
              alt="Graduación"
            />
          </div>

          <div className="info-logro">
            <h3>Graduarme</h3>
            <p>Institución: Colegio Integrado de Soacha</p>
            <p>Año: 2024</p>
          </div>
        </div>

        {/* Técnico */}
        <div className="tarjeta-logro">
          <div className="foto-logro">
            <img
              src={tecnico}
              alt="Técnico en Integración de Contenidos Digitales"
            />
          </div>

          <div className="info-logro">
            <h3>Técnico en Integración de Contenidos Digitales</h3>
            <p>Institución: SENA</p>
            <p>Año: 2024</p>
          </div>
        </div>

        {/* Tecnólogo */}
        <div className="tarjeta-logro">
          <div className="foto-logro">
            <img
              src={tecnologo}
              alt="Tecnólogo en ADSO"
            />
          </div>

          <div className="info-logro">
            <h3>Tecnólogo en ADSO</h3>
            <p>Institución: SENA</p>
            <p>En formación</p>
          </div>
        </div>

      </main>

      <div className="boton-centro">
        <Link to="/" className="inicio">
          Volver al Inicio
        </Link>
      </div>

      <Footer />

    </div>
  );
}

export default Logros;

