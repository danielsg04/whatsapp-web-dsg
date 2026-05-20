import './Sidebar.css'

// Función para sacar las iniciales del nombre
function obtenerIniciales(nombre) {
  return nombre
    .split(' ')
    .map(palabra => palabra[0])
    .join('')
    .toUpperCase()
}

function Sidebar({ chats, chatActivo, seleccionarChat, busqueda, cambiarBusqueda}) {
  return (
    <div className="sidebar">

      {/* Cabecera */}
      <div className="header">
        <span className="titulo">WhatsApp</span>
      </div>

      {/* Buscador */}
      <div className="busquedaWrapper">
        <input
          className="inputBusqueda"
          type="text"
          placeholder="Buscar contacto"
          value={busqueda}
          onChange={e => onCambiarBusqueda(e.target.value)}
        />
      </div>

      {/* Lista de chats */}
      <div className="listaChats">

        {chats.map(chat => (
          <div
            key={chat.id}
            className={`chatItem ${
              chat.id === chatActivo ? 'activo' : ''
            }`}
            onClick={() => seleccionarChat(chat)}
          >

            {/* Foto de perfil */}
            <div
              className="foto-perfil"
              style={{ background: chat.color }}
            >
              {obtenerIniciales(chat.nombre)}
            </div>

            {/* Info del contacto*/}
            <div className="info-izquierda">
              <span className="nombre">
                {chat.nombre}
              </span>

              <span className="mensaje-inferior">
                {chat.mensajes[chat.mensajes.length - 1].texto || ''}
              </span>
            </div>

            {/* Hora e icono para mensajes no leidos */}
            <div className="info-derecha">

              <span className="hora">
                {chat.hora}
              </span>

              {chat.noLeidos > 0 && (
                <span className="iconoNoLeido">
                  {chat.noLeidos}
                </span>
              )}
            </div>
          </div>
        ))}

        {/* Sin resultados */}
        {chats.length === 0 && (
          <p className="sinResultados">
            No se encontraron chats
          </p>
        )}
      </div>
    </div>
  )
}

export default Sidebar