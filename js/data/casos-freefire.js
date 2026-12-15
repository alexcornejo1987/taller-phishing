/* ============================================================
   Casos de FREE FIRE — 4 casos ficticios
   Todos se presentan como chats dentro del juego (ventana "Chat"),
   tal como en la captura de referencia del taller.
   Contactos, mensajes y enlaces son inventados. Sin imágenes externas.
   ============================================================ */

window.CASOS_FREEFIRE = [
  {
    id: 'ff-01',
    canal: 'freefire',
    tipo: 'chat',
    titulo: '10.000 diamantes de aniversario',
    remitenteVisible: 'FF Latinoamérica',
    fecha: 'Hoy, 12:00',
    horaCorta: '12:00',
    fragmento: '¡Ganaste 10.000 diamantes! Reclama aquí antes de que expire.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: '¡Felicitaciones, jugador! Ganaste 10.000 diamantes por el aniversario de Free Fire.',
        hora: '12:00'
      },
      {
        de: 'yo',
        texto: '¿En serio? ¿Cómo lo reclamo?',
        hora: '12:01'
      },
      {
        de: 'ellos',
        texto: 'Entra aquí antes de que expire: https://freefire-premios.top/reclamar',
        hora: '12:01'
      },
      {
        de: 'ellos',
        texto: 'Ingresa tu ID y tu contraseña para acreditarlos en tu cuenta.',
        hora: '12:02'
      }
    ],
    esPhishing: true,
    senal: 'El enlace freefire-premios.top no es un dominio oficial de Garena/Free Fire. Ningún evento legítimo pide tu contraseña para entregar diamantes: el premio se acredita dentro de la cuenta, sin formularios externos.',
    refuerzo: 'Los diamantes gratis con contraseña no existen. Nunca entregues tus credenciales.'
  },
  {
    id: 'ff-02',
    canal: 'freefire',
    tipo: 'chat',
    titulo: 'Pase Élite de regalo',
    remitenteVisible: 'Admin Free Fire Oficial',
    fecha: 'Hoy, 12:10',
    horaCorta: '12:10',
    fragmento: 'Ganaste el Pase Élite. Para acreditarlo necesito los datos de tu tarjeta.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Hola, ganaste el Pase Élite de la temporada.',
        hora: '12:08'
      },
      {
        de: 'ellos',
        texto: 'Para acreditarlo necesito los datos de tu tarjeta: número, vencimiento y CVV.',
        hora: '12:09'
      },
      {
        de: 'ellos',
        texto: 'Es solo para verificar que eres mayor de edad. No compartas esto con nadie.',
        hora: '12:10'
      }
    ],
    esPhishing: true,
    senal: 'Un administrador de Free Fire nunca pide datos de tarjeta por chat. El supuesto "premio" y la supuesta verificación de edad son excusas para robar datos bancarios.',
    refuerzo: 'Un admin de juego no necesita los datos de tu tarjeta. Nunca los entregues.'
  },
  {
    id: 'ff-03',
    canal: 'freefire',
    tipo: 'chat',
    titulo: 'Actualización 2.104 disponible',
    remitenteVisible: 'Free Fire',
    fecha: 'Ayer, 18:30',
    horaCorta: '18:30',
    fragmento: 'Correcciones de rendimiento y mejoras en Battle Royale. Actualiza desde la tienda oficial.',
    noLeido: false,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Jugador, la actualización 2.104 ya está disponible con correcciones de rendimiento y mejoras en Battle Royale.',
        hora: '18:30'
      },
      {
        de: 'ellos',
        texto: 'Instálala solo desde la tienda oficial de aplicaciones de tu dispositivo. No compartas tu contraseña con nadie.',
        hora: '18:30'
      }
    ],
    esPhishing: false,
    senal: 'El aviso no pide contraseña, tarjeta ni códigos, no incluye enlaces y remite a la tienda oficial de aplicaciones. Una actualización legítima se instala desde la tienda del dispositivo.',
    refuerzo: 'Actualiza solo desde la tienda oficial. Ningún parche se instala con tu contraseña.'
  },
  {
    id: 'ff-04',
    canal: 'freefire',
    tipo: 'chat',
    titulo: 'Generador de códigos de canje',
    remitenteVisible: 'FF Diamantes Pro',
    fecha: 'Hoy, 12:20',
    horaCorta: '12:20',
    fragmento: 'Códigos ilimitados para diamantes. Ingresa tu ID y contraseña para verificar la cuenta.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Crea códigos de canje ilimitados para diamantes, pases y skins exclusivas.',
        hora: '12:20'
      },
      {
        de: 'ellos',
        texto: 'Ingresa tu ID y contraseña para verificar la cuenta aquí: https://ff-diamantes-pro.top/generador',
        hora: '12:20'
      }
    ],
    esPhishing: true,
    senal: 'No existen generadores legítimos de códigos de Free Fire. La herramienta pide ID y contraseña, y promete códigos ilimitados: es una estafa para robar cuentas.',
    refuerzo: 'Los generadores de diamantes no existen. Si piden tu contraseña, es una trampa.'
  }
];
