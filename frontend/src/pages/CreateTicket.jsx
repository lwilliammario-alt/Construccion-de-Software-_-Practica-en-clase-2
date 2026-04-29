// Importa el hook useState de React para gestionar el estado local del componente
import { useState } from "react";

// Componente funcional que representa el formulario de registro de tickets
function CreateTicket() {
  // Estado local para almacenar el valor del campo "Título" del formulario
  const [titulo, setTitulo] = useState("");

  // Estado local para almacenar el valor del campo "Descripción" del formulario
  const [descripcion, setDescripcion] = useState("");

  // Función manejadora del envío del formulario, declarada como asíncrona para usar await
  const handleSubmit = async (e) => {
    // Previene el comportamiento por defecto del formulario (recarga de página)
    e.preventDefault();

    // Construye el objeto ticket con los datos actuales del estado
    const ticket = {
      titulo,       // Título ingresado por el usuario
      descripcion,  // Descripción ingresada por el usuario
    };

    try {
      // Realiza una solicitud HTTP POST a la API del backend para registrar el ticket
      const response = await fetch("http://localhost:5139/api/ticket", {
        method: "POST",                            // Método HTTP de la solicitud
        headers: {
          "Content-Type": "application/json",      // Indica que el cuerpo es JSON
        },
        body: JSON.stringify(ticket),              // Serializa el objeto ticket a JSON
      });

      // Muestra en consola el código de estado HTTP de la respuesta (ej. 200, 400, 500)
      console.log("STATUS:", response.status);

      // Lee la respuesta del servidor como texto plano (más seguro que parsear directo a JSON)
      const text = await response.text();

      // Muestra en consola el contenido crudo de la respuesta para depuración
      console.log("RESPUESTA RAW:", text);

      // Si la respuesta no fue exitosa (código fuera del rango 200-299), muestra un error
      if (!response.ok) {
        alert("Error del servidor");
        return; // Detiene la ejecución del resto del handler
      }

      // Intenta convertir el texto de la respuesta a un objeto JSON
      try {
        const data = JSON.parse(text);
        // Muestra el mensaje de éxito del servidor o un mensaje genérico de respaldo
        alert(data.mensaje || "Ticket registrado correctamente");
      } catch {
        // Si el texto no es JSON válido, lo muestra directamente como mensaje
        alert(text);
      }

      // Limpia el campo de título del formulario después del registro exitoso
      setTitulo("");

      // Limpia el campo de descripción del formulario después del registro exitoso
      setDescripcion("");

    } catch (error) {
      // Captura errores de red u otros errores inesperados y los registra en consola
      console.error("ERROR REAL:", error);

      // Informa al usuario que ocurrió un error durante el registro
      alert("Error al registrar");
    }
  };

  // Renderiza el formulario de registro de ticket
  return (
    // Contenedor principal con padding para separar el contenido de los bordes
    <div style={{ padding: "20px" }}>
      {/* Título de la sección del formulario */}
      <h2>Registro de Ticket</h2>

      {/* Formulario que llama a handleSubmit al ser enviado */}
      <form onSubmit={handleSubmit}>
        {/* Contenedor del campo de título */}
        <div>
          <input
            type="text"                                      // Campo de texto simple
            placeholder="Título"                             // Texto de ayuda dentro del campo
            value={titulo}                                   // Valor controlado por el estado
            onChange={(e) => setTitulo(e.target.value)}      // Actualiza el estado al escribir
            required                                         // El campo es obligatorio
          />
        </div>

        {/* Espacio visual entre los campos */}
        <br />

        {/* Contenedor del campo de descripción */}
        <div>
          <textarea
            placeholder="Descripción"                        // Texto de ayuda dentro del área
            value={descripcion}                              // Valor controlado por el estado
            onChange={(e) => setDescripcion(e.target.value)} // Actualiza el estado al escribir
            required                                         // El campo es obligatorio
          />
        </div>

        {/* Espacio visual antes del botón */}
        <br />

        {/* Botón que envía el formulario y dispara handleSubmit */}
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

// Exporta el componente para que pueda ser usado en App.jsx
export default CreateTicket;