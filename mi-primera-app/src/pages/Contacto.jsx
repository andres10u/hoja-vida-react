import "../styles/App.css";
import { Link } from "react-router-dom";
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";
import { useState } from "react";

function Contacto() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [requiereServicio, setRequiereServicio] = useState("");
  const [necesidad, setNecesidad] = useState("");

  const enviarFormulario = async (e) => {
    e.preventDefault();

    const datos = {
      nombre,
      correo,
      telefono,
      requiere_servicio: requiereServicio,
      necesidad,
    };

    try {
      const respuesta = await fetch(
        "http://localhost/backend/contacto.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(datos),
        }
      );

      const resultado = await respuesta.json();

      if (resultado.success) {
        alert("Datos guardados correctamente");

        setNombre("");
        setCorreo("");
        setTelefono("");
        setRequiereServicio("");
        setNecesidad("");
      } else {
        alert("Error al guardar los datos");
      }
    } catch (error) {
      console.error(error);
      alert("No se pudo conectar con el servidor");
    }
  };

  return (
    <div className="pagina">
      <Header />

      <main className="contenido-contacto">
        <h1>Contacto</h1>

        <div className="tarjeta-contacto">
          <h2>¿Qué piensa de mi hoja de vida?</h2>

          <form
            className="formulario-contacto"
            onSubmit={enviarFormulario}
          >
            <div className="campo">
              <label>Nombre</label>
              <input
                type="text"
                placeholder="Escribe tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label>Correo electrónico</label>
              <input
                type="email"
                placeholder="ejemplo@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label>Número de teléfono</label>
              <input
                type="tel"
                placeholder="Escribe tu número"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label>
                ¿Requiere de mis servicios como desarrollador?
              </label>

              <div className="opciones">
                <label>
                  <input
                    type="radio"
                    name="servicio"
                    value="si"
                    checked={requiereServicio === "si"}
                    onChange={(e) =>
                      setRequiereServicio(e.target.value)
                    }
                    required
                  />
                  Sí
                </label>

                <label>
                  <input
                    type="radio"
                    name="servicio"
                    value="no"
                    checked={requiereServicio === "no"}
                    onChange={(e) =>
                      setRequiereServicio(e.target.value)
                    }
                  />
                  No
                </label>
              </div>
            </div>

            <div className="campo">
              <label>Cuéntame la necesidad</label>

              <textarea
                rows="5"
                placeholder="Escribe aquí tu necesidad..."
                value={necesidad}
                onChange={(e) => setNecesidad(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="boton-enviar">
              Enviar formulario
            </button>
          </form>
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

export default Contacto;