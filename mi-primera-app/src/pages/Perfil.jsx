import "../styles/App.css";
import { Link } from "react-router-dom";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";
import perfil from "../assets/perfil.jpg";

function Perfil() {
  return (
    <div className="pagina">

      <Header />

      <main className="contenido">

        <section className="izquierda">

          <Link to="/" className="inicio">
            Volver al Inicio
          </Link>

          <div className="foto">
            <img src={perfil} alt="Foto de perfil" />
          </div>

        </section>

        <section className="derecha">

          <h1>Perfil Profesional</h1>

          <p className="descripcion">
            Profesional con conocimientos en tecnologías, herramientas digitales,
            gestión de proyectos, análisis de información y trabajo colaborativo.
            Este espacio contiene el resumen ejecutivo del perfil.
          </p>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Perfil;