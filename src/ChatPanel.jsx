import { useRef, useEffect } from 'react'
import './ChatPanel.css'

// Función para sacar las iniciales del nombre
function obtenerIniciales(nombre) {
  return nombre
    .split(' ')
    .map(palabra => palabra[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function ChatPanel({ chat, textoInput, cambiarTexto, enviar }) {
  // Referencia al final de la lista de mensajes
  const refFinal = useRef(null)

  // Scroll automático
  useEffect(() => {
    if (refFinal.current) {
      refFinal.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chat?.mensajes])

  // Pantalla inicial, si no hay chats, aparece el mensaje tipico
  if (!chat) {
    return (
      <div className="bienvenida">
        <div className="icono">
          <img src="../img/chat.svg" alt="Icono Chat" />
        </div>
        <p>Selecciona un chat para empezar</p>
      </div>
    )
  }

  return (
    <div className="panel">

      {/* Barra superior */}
      <div className="topbar">
        <div
          className="avatar"
          style={{ background: chat.color }}
        >
          {obtenerIniciales(chat.nombre)}
        </div>

        <div className="infoContacto">
          <span className="nombre">{chat.nombre}</span>
        </div>
      </div>

      {/* Mensajes */}
      <div className="mensajes">
        {chat.mensajes.map(mensaje => (
          <div
            key={mensaje.id}
            className={`burbuja ${mensaje.tipo}`}
          >
            <span>{mensaje.texto}</span>

            <span className="hora">
              {mensaje.hora}
            </span>
          </div>
        ))}

        <div ref={refFinal} />
      </div>

      {/* Input */}
      <div className="inputArea">
        <input
          type="text"
          placeholder="Escribe un mensaje"
          className="inputTexto"
          value={textoInput}
          onChange={e => cambiarTexto(e.target.value)}
        />

        <button
          className="botonEnviar"
          onClick={enviar}
        >
          <img src="../img/send_arrow.svg" alt="Enviar" />
        </button>
      </div>
    </div>
  )
}

export default ChatPanel