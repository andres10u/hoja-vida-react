import { Routes, Route } from "react-router-dom";

import Inicio from "./pages/Inicio";
import Perfil from "./pages/Perfil";
import Logros from "./pages/Logros";
import Experiencia from "./pages/Experiencia";
import Habilidades from "./pages/Habilidades";
import Contacto from "./pages/Contacto";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/logros" element={<Logros />} />
      <Route path="/experiencia" element={<Experiencia />} />
      <Route path="/habilidades" element={<Habilidades />} />
      <Route path="/contacto" element={<Contacto />} />
    </Routes>
  );
}

export default App;