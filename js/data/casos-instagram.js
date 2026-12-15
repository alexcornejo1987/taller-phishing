/* ============================================================
   Casos de INSTAGRAM — 5 casos ficticios
   Usuarios, perfiles y enlaces inventados.
   La interfaz imita la bandeja de mensajes web (tema claro).
   ============================================================ */

window.CASOS_INSTAGRAM = [
  {
    id: 'ig-01',
    canal: 'instagram',
    remitenteVisible: 'verificacion.azul.oficial',
    nombreMostrar: 'Verificación Azul',
    tipo: 'dm',
    solicitud: true,
    estado: 'No te sigue · cuenta nueva',
    fecha: 'Hoy',
    horaCorta: '09:02',
    fragmento: 'Tu cuenta fue seleccionada para la verificación azul gratis. Actívala hoy.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: '¡Felicidades! Tu cuenta fue seleccionada para recibir la verificación azul gratis.',
        hora: '09:01'
      },
      {
        de: 'ellos',
        texto: 'Actívala hoy aquí antes de que expire: https://meta-verify.top/instagram',
        hora: '09:02'
      }
    ],
    esPhishing: true,
    senal: 'La verificación azul no se regala por DM ni se activa desde meta-verify.top. El perfil no te sigue, es nuevo y el enlace no pertenece a instagram.com.',
    refuerzo: 'La verificación azul no se regala por DM. Se solicita desde la app oficial.'
  },
  {
    id: 'ig-02',
    canal: 'instagram',
    remitenteVisible: 'soporte.meta.seguridad',
    nombreMostrar: 'Meta Support',
    tipo: 'dm',
    solicitud: true,
    estado: 'No te sigue · cuenta nueva',
    fecha: 'Hoy',
    horaCorta: '10:26',
    fragmento: 'Tu cuenta está comprometida. Envíanos tu contraseña y el código de 6 dígitos.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Detectamos que tu cuenta está comprometida y podría ser suspendida.',
        hora: '10:25'
      },
      {
        de: 'ellos',
        texto: 'Para recuperarla, envíanos tu contraseña actual y el código de 6 dígitos que llegará a tu correo.',
        hora: '10:26'
      }
    ],
    esPhishing: true,
    senal: 'Meta no inicia conversaciones por DM para pedir la contraseña ni códigos de verificación. El perfil imita al soporte, es nuevo y no está verificado.',
    refuerzo: 'El soporte real nunca te escribe primero para pedir tu contraseña.'
  },
  {
    id: 'ig-03',
    canal: 'instagram',
    remitenteVisible: 'javiera.munoz',
    nombreMostrar: 'Javiera Muñoz',
    tipo: 'dm',
    solicitud: false,
    estado: 'Activa hace 5 min',
    fecha: 'Hoy',
    horaCorta: '11:40',
    fragmento: 'Mira este meme, me acordé de ti 😂',
    noLeido: false,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Mira este meme, me acordé de ti 😂',
        hora: '11:38',
        meme: {
          caption: 'cuando el profe dice "saquen una hoja" y todos empiezan a rezar'
        }
      },
      {
        de: 'yo',
        texto: 'Jajaja terrible 😂',
        hora: '11:40'
      }
    ],
    esPhishing: false,
    senal: 'Es una amiga conocida, el mensaje es cotidiano y no pide datos ni enlaces. Aun así, si su cuenta fuera comprometida, un mensaje raro o un pedido de dinero serían la señal.',
    refuerzo: 'Un meme no pide datos. Si un conocido cambia de tema y pide plata o claves, verifica.'
  },
  {
    id: 'ig-04',
    canal: 'instagram',
    remitenteVisible: 'seguidores.gratis.chile',
    nombreMostrar: 'Seguidores Gratis CL',
    tipo: 'dm',
    solicitud: true,
    estado: 'No te sigue · cuenta nueva',
    fecha: 'Hoy',
    horaCorta: '12:15',
    fragmento: '¡Gana 5.000 seguidores gratis! Ingresa tu usuario y contraseña.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: '¡Gana 5.000 seguidores gratis y haz crecer tu perfil!',
        hora: '12:14'
      },
      {
        de: 'ellos',
        texto: 'Ingresa tu usuario y contraseña en https://seguidores-gratis.top/activar para activar el paquete.',
        hora: '12:15'
      }
    ],
    esPhishing: true,
    senal: 'No existe un servicio legítimo que regale seguidores pidiendo tu contraseña. El dominio seguidores-gratis.top no es de Instagram y el perfil no te sigue.',
    refuerzo: 'Ninguna app legítima necesita tu contraseña para darte seguidores.'
  },
  {
    id: 'ig-05',
    canal: 'instagram',
    remitenteVisible: 'Instagram',
    nombreMostrar: 'Instagram',
    tipo: 'notificacion',
    solicitud: false,
    estado: 'Notificación del sistema',
    fecha: 'Hace 2 horas',
    horaCorta: 'Hace 2 h',
    fragmento: 'camila.vega empezó a seguirte.',
    noLeido: false,
    notificacion: {
      usuario: 'camila.vega',
      texto: 'empezó a seguirte',
      hora: 'Hace 2 horas'
    },
    mensajes: [],
    esPhishing: false,
    senal: 'Es una notificación normal de nuevo seguidor: no incluye enlaces, no pide datos y no solicita acciones fuera de la app.',
    refuerzo: 'Una notificación real no necesita que entregues datos ni que salgas de la app.'
  }
];
