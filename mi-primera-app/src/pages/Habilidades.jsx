import "../styles/App.css";
import { Link } from "react-router-dom";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";

import competencias from "../assets/competencias.jpg";
import habilidades from "../assets/habilidades.jpg";
import pasatiempos from "../assets/pasatiempos.jpg";

function Habilidades() {
  return (
    <div className="pagina">

      <Header />

      <main className="contenido-habilidades">

        <h1>Habilidades</h1>

        <div className="contenedor-habilidades">

          {/* COMPETENCIAS TÉCNICAS */}
          <section className="tarjeta-habilidad">
            <img
              src={competencias}
              alt="Competencias Técnicas"
              className="imagen-habilidad"
            />

            <h2>Competencias Técnicas</h2>

            <p>HTML</p>
            <p>CSS</p>
            <p>JavaScript</p>
            <p>React</p>
            <p>MySQL</p>
          </section>

          {/* HABILIDADES BLANDAS */}
          <section className="tarjeta-habilidad">
            <img
              src={habilidades}
              alt="Habilidades Blandas"
              className="imagen-habilidad"
            />

            <h2>Habilidades Blandas</h2>

            <p>Trabajo en equipo</p>
            <p>Comunicación</p>
            <p>Responsabilidad</p>
            <p>Creatividad</p>
            <p>Compromiso</p>
          </section>

          {/* PASATIEMPOS */}
          <section className="tarjeta-habilidad">
            <img
              src={pasatiempos}
              alt="Pasatiempos Destacados"
              className="imagen-habilidad"
            />

            <h2>Pasatiempos Destacados</h2>

            <p>Escuchar música</p>
            <p>Videojuegos</p>
            <p>Jugar fútbol</p>
            <p>Ver películas</p>
            <p>Compartir con amigos</p>
          </section>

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

export default Habilidades;

