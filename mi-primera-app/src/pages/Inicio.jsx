import "../styles/App.css";
import { Link } from "react-router-dom";
import perfil from "../assets/perfil.jpg";

function Inicio() {
  return (
    <div className="pagina">

      <header className="header">
        <h2>Hoja de Vida Digital</h2>
      </header>

      <main className="contenido">

        <section className="izquierda">

          <h1>HOJA DE VIDA DIGITAL</h1>

          <p className="subtitulo">
            Bienvenido a mi Hoja de Vida Digital
          </p>

          <div className="botones">

            <Link to="/perfil" className="boton-link">
              Perfil Profesional
            </Link>

            <Link to="/logros" className="boton-link">
              Logros Académicos
            </Link>

            <Link to="/experiencia" className="boton-link">
              Experiencia Laboral
            </Link>

            <Link to="/habilidades" className="boton-link">
              Habilidades
            </Link>

          </div>

        </section>


        <section className="derecha">

          <div className="foto">
            <img src={perfil} alt="Foto de perfil" />
          </div>

          <Link to="/contacto" className="contacto">
            📧 Contacto
          </Link>

        </section>

      </main>


      <footer className="footer">
        <h3>
          📞 323 9407088 | ✉️ urrego123andres@gmail.com
        </h3>
      </footer>

    </div>
  );
}

export default Inicio;