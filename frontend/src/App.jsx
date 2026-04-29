// Importa el componente de formulario de creación de tickets desde la carpeta de páginas
import CreateTicket from "./pages/CreateTicket";

// Componente raíz de la aplicación: actúa como punto de entrada del árbol de componentes
function App() {
  // Renderiza directamente la página de creación de ticket como única vista de la app
  return <CreateTicket />;
}

// Exporta el componente App para que pueda ser montado en main.jsx
export default App;