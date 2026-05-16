import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// Borré el index.css porque no lo usé, pero si quieres agregar estilos globales puedes crear un archivo nuevo y importarlo aquí.
// Lo que se suele incluir en el index.css son fuentes de letra, estilos modificados para html tags, variables css globales y otros.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
