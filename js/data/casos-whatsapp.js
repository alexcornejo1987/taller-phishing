/* ============================================================
   Casos de WHATSAPP — 5 casos ficticios
   Números del rango 5555, perfiles y enlaces inventados.
   La interfaz imita la app de escritorio (tema claro) de referencia.
   ============================================================ */

window.CASOS_WHATSAPP = [
  {
    id: 'wa-01',
    canal: 'whatsapp',
    remitenteVisible: 'Reclutamiento Remoto',
    numero: '+56 9 5555 0301',
    estado: 'número desconocido',
    tipoContacto: 'unknown',
    fecha: 'Hoy',
    horaCorta: '08:42',
    fragmento: 'Buscamos personas para trabajo desde casa. Ganan hasta $800.000 semanales.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Hola 👋 Vi tu número en un grupo de empleos.',
        hora: '08:40'
      },
      {
        de: 'ellos',
        texto: 'Buscamos personas para trabajo desde casa. Ganas hasta $800.000 semanales solo con tu celular.',
        hora: '08:41'
      },
      {
        de: 'ellos',
        texto: 'Postula aquí y te contactamos hoy: https://trabajo-casa-cl.top/postulacion',
        hora: '08:42'
      }
    ],
    esPhishing: true,
    senal: 'El número es desconocido, ofrece un sueldo semanal irreal por "solo usar el celular" y envía a un dominio .top. Es una oferta laboral no solicitada que busca tus datos o un pago.',
    refuerzo: 'Si el trabajo es demasiado bueno y llega por un número desconocido, desconfía.'
  },
  {
    id: 'wa-02',
    canal: 'whatsapp',
    remitenteVisible: '+56 9 5555 0302',
    numero: '+56 9 5555 0302',
    estado: 'número desconocido',
    tipoContacto: 'unknown',
    fecha: 'Hoy',
    horaCorta: '09:18',
    fragmento: 'Mamá, cambié de número. Necesito que me transfieras $150.000 para una urgencia.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Mamá, hola. Cambié de número porque se me rompió el teléfono.',
        hora: '09:16'
      },
      {
        de: 'ellos',
        texto: 'Necesito que me transfieras $150.000 a esta cuenta para una urgencia. Te paso los datos.',
        hora: '09:17'
      },
      {
        de: 'ellos',
        texto: 'No me llames, estoy en una reunión. Hazlo ahora por favor.',
        hora: '09:18'
      }
    ],
    esPhishing: true,
    senal: 'Un número nuevo dice ser un familiar, pide dinero urgente y evita que lo llamen. Es el patrón clásico de suplantación: verifica llamando al número antiguo o en persona.',
    refuerzo: 'Un familiar no cambia de número y pide plata sin que puedas llamarlo. Verifica siempre.'
  },
  {
    id: 'wa-03',
    canal: 'whatsapp',
    remitenteVisible: 'Martina Rojas',
    numero: '+56 9 5555 0134',
    estado: 'en línea',
    tipoContacto: 'friend',
    fecha: 'Hoy',
    horaCorta: '10:05',
    fragmento: 'Oye, mira el video que te decía 😂',
    noLeido: false,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Oye, mira el video que te decía 😂',
        hora: '10:03'
      },
      {
        de: 'ellos',
        texto: 'Es de la selección, está bueno: https://www.youtube.com/watch?v=cl-seleccion-2026',
        hora: '10:04'
      },
      {
        de: 'yo',
        texto: 'Jajaja ya lo veo, gracias 🙌',
        hora: '10:05'
      }
    ],
    esPhishing: false,
    senal: 'Es un contacto conocido, el enlace apunta a youtube.com y no pide datos. Aun así, una cuenta puede estar comprometida: si el mensaje cambia de tono o pide algo raro, verifica por otra vía.',
    refuerzo: 'Un remitente conocido no siempre significa cuenta segura: mira el contexto y el dominio.'
  },
  {
    id: 'wa-04',
    canal: 'whatsapp',
    remitenteVisible: 'Falabella Oficial ✅',
    numero: '+56 9 5555 0303',
    estado: 'número desconocido',
    tipoContacto: 'unknown',
    fecha: 'Hoy',
    horaCorta: '11:11',
    fragmento: '¡Ganaste un cupón de $100.000! Completa el formulario con los datos de tu tarjeta.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: '¡Felicitaciones! Ganaste un cupón de $100.000 en Falabella.',
        hora: '11:10'
      },
      {
        de: 'ellos',
        texto: 'Completa el formulario con tus datos y el número de tu tarjeta para recibirlo: https://falabella-premios.top/formulario',
        hora: '11:11'
      }
    ],
    esPhishing: true,
    senal: 'El número es desconocido, el nombre imita una marca con un ✅ y el dominio falabella-premios.top no es falabella.com. Un cupón no se canjea entregando los datos de la tarjeta.',
    refuerzo: 'Las tiendas no regalan cupones pidiendo el número y el CVV de tu tarjeta.'
  },
  {
    id: 'wa-05',
    canal: 'whatsapp',
    remitenteVisible: '3° Medio B — Matemática',
    numero: null,
    estado: '12 participantes',
    tipoContacto: 'group',
    fecha: 'Hoy',
    horaCorta: '12:20',
    fragmento: 'Profe Carolina: la prueba se mantiene para el viernes. Mañana subo la guía.',
    noLeido: false,
    mensajes: [
      {
        de: 'ellos',
        autor: 'Profe Carolina',
        texto: 'Hola curso, recuerden que la prueba se mantiene para el viernes.',
        hora: '12:18'
      },
      {
        de: 'ellos',
        autor: 'Profe Carolina',
        texto: 'Mañana subo la guía al Classroom. No necesito que me envíen datos por aquí.',
        hora: '12:20'
      },
      {
        de: 'yo',
        texto: 'Gracias, profe 🙌',
        hora: '12:21'
      }
    ],
    esPhishing: false,
    senal: 'Es un grupo conocido, el mensaje es coherente con el contexto escolar y no pide datos ni incluye enlaces. Si un "profesor" pidiera pagos o claves por el grupo, habría que verificar por otro canal.',
    refuerzo: 'El contexto importa: un mensaje normal en un grupo conocido no necesita links ni datos.'
  }
];
