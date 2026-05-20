import { chatsIniciales } from './datos.js'
import { useState } from 'react'
import Sidebar from './Sidebar.jsx'
import ChatPanel from './ChatPanel.jsx'

import './App.css'

function App() {
  // Estado con todos los chats
  const [chats, setChats] = useState(chatsIniciales)

  // ID del chat que está abierto ahora mismo
  const [chatActivo, setChatActivo] = useState(null)

  // Texto que el usuario está escribiendo
  const [textoInput, setTextoInput] = useState('')

  // Texto del buscador
  const [busqueda, setBusqueda] = useState('')

  // Seleccionar un chat y marcar sus mensajes como leídos
  function seleccionarChat(chat) {
    setChatActivo(chat.id)
    setChats(prev =>
      prev.map(e => e.id === chat.id ? { ...e, noLeidos: 0 } : e)
    )
  }

  // Enviar un mensaje nuevo
  function enviarMensaje() {
    const texto = textoInput.trim()

    // Si el input está vacío o no hay chat abierto, no hacemos nada
    if (!texto || !chatActivo) return

    // Cogemos la hora actual en formato HH:MM
    const hora = new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    })

    // Creamos el objeto del nuevo mensaje
    const nuevoMensaje = {
      id: Date.now(), // usamos timestamp como id único
      texto,
      tipo: 'enviado',
      hora,
    }

    // Añadimos el mensaje al chat correspondiente
    setChats(prev =>
      prev.map(e =>
        e.id === chatActivo
          ? { ...e, mensajes: [...e.mensajes, nuevoMensaje], hora }
          : e
      )
    )

    // Limpiamos el input
    setTextoInput('')
  }

  // Filtrar chats
  const chatsFiltrados = chats.filter(e =>
    e.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  // Obtener el chat completo del chat activo
  const chatAbierto = chats.find(e => e.id === chatActivo)

  return (
    // Pasamos a los demás componentes los estados para trabajar desde ahí
    <div className="appWrapper">
      <Sidebar
        chats={chatsFiltrados}
        chatActivo={chatActivo}
        seleccionarChat={seleccionarChat}
        busqueda={busqueda}
        cambiarBusqueda={setBusqueda}
      />
      <ChatPanel
        chat={chatAbierto}
        textoInput={textoInput}
        cambiarTexto={setTextoInput}
        enviar={enviarMensaje}
      />
    </div>
  )
}

export default App
