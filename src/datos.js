// Datos de ejemplo para los chats
// Puedes añadir más chats o mensajes aquí

export const chatsIniciales = [
  {
    id: 1,
    nombre: "María García",
    color: "#128C7E",
    hora: "10:02",
    noLeidos: 1,
    mensajes: [
      { id: 1, texto: "Hola! Cómo estás?", tipo: "recibido", hora: "10:00" },
      { id: 2, texto: "Muy bien, gracias! Y tú?", tipo: "enviado", hora: "10:01" },
      { id: 3, texto: "También! Quedamos para el proyecto mañana?", tipo: "recibido", hora: "10:02" },
    ],
  },
  {
    id: 2,
    nombre: "Carlos López",
    color: "#075E54",
    hora: "9:32",
    noLeidos: 0,
    mensajes: [
      { id: 1, texto: "Oye, has visto el examen de mañana?", tipo: "recibido", hora: "9:30" },
      { id: 2, texto: "Sí, parece difícil 😅", tipo: "enviado", hora: "9:32" },
    ],
  },
  {
    id: 3,
    nombre: "Grupo DAW 2025",
    color: "#25D366",
    hora: "ayer",
    noLeidos: 2,
    mensajes: [
      { id: 1, texto: "Reunión de proyecto el viernes a las 16h", tipo: "recibido", hora: "ayer" },
      { id: 2, texto: "Perfecto, allí estaré", tipo: "enviado", hora: "ayer" },
      { id: 3, texto: "Alguien tiene los apuntes de React?", tipo: "recibido", hora: "ayer" },
    ],
  }
]
