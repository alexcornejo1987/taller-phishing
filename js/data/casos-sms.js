/* ============================================================
   Casos de SMS — 6 casos ficticios
   Conversaciones inventadas con apariencia de iPhone (Mensajes).
   Los números usan el rango 5555 (ficticio) para evitar confusiones.
   Los remitentes alfanuméricos pueden ser falsificados en la vida real.
   ============================================================ */

window.CASOS_SMS = [
  {
    id: 'sms-01',
    canal: 'sms',
    remitenteVisible: 'BancoEstado',
    numero: null,
    tipoRemitente: 'alfanumérico',
    fecha: 'Hoy, 09:14',
    horaCorta: '09:14',
    fragmento: 'Tienes un bono de $85.000 pendiente. Valida tus datos antes de 24 hrs: bit.ly/taller-8k2',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'BancoEstado: Tienes un bono de $85.000 pendiente por Asignación Escolar. Valida tus datos antes de 24 hrs: https://bit.ly/taller-8k2',
        hora: '09:14'
      },
      {
        de: 'yo',
        texto: '¿Cómo lo valido?',
        hora: '09:15'
      },
      {
        de: 'ellos',
        texto: 'Entra al link y completa tu RUT y tu clave. Es rápido y seguro.',
        hora: '09:15'
      }
    ],
    esPhishing: true,
    senal: 'El remitente es un nombre alfanumérico que se puede falsificar y el enlace usa un acortador (bit.ly) que oculta el destino. BancoEstado no envía bonos por SMS ni pide validar datos o claves desde un enlace.',
    refuerzo: 'Los acortadores ocultan el destino. Expande antes de confiar y entra a la app oficial.'
  },
  {
    id: 'sms-02',
    canal: 'sms',
    remitenteVisible: '+56 9 5555 0201',
    numero: '+56 9 5555 0201',
    tipoRemitente: 'número desconocido',
    fecha: 'Hoy, 10:47',
    horaCorta: '10:47',
    fragmento: 'Chilexpress: tu enlace CHX-2291 está retenido. Paga $1.990 para liberarlo hoy.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Chilexpress: tu enlace CHX-2291 está retenido. Paga $1.990 en https://chilexpress-pagos.top/liberar para liberarlo hoy.',
        hora: '10:47'
      },
      {
        de: 'yo',
        texto: '¿Puedo pagar en la sucursal?',
        hora: '10:49'
      },
      {
        de: 'ellos',
        texto: 'No, el pago es solo por el link. Si no pagas hoy, el paquete se devuelve.',
        hora: '10:50'
      }
    ],
    esPhishing: true,
    senal: 'El número es desconocido y el dominio chilexpress-pagos.top no es chilexpress.cl. El mensaje pide un pago urgente por un enlace y te impide usar el canal oficial: Chilexpress no cobra así por SMS.',
    refuerzo: 'Un cobro urgente por SMS es una señal de alarma. Verifica el envío en la app oficial.'
  },
  {
    id: 'sms-03',
    canal: 'sms',
    remitenteVisible: 'Gobierno de Chile',
    numero: null,
    tipoRemitente: 'alfanumérico',
    fecha: 'Hoy, 11:20',
    horaCorta: '11:20',
    fragmento: 'Bono 2026: tienes $250.000 disponibles. Reclama antes del viernes.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Bono 2026: tienes $250.000 disponibles. Reclama antes del viernes en https://bono2026-chile.info/reclamar',
        hora: '11:20'
      },
      {
        de: 'yo',
        texto: '¿Ahí tengo que escribir mi RUT y mi clave?',
        hora: '11:22'
      },
      {
        de: 'ellos',
        texto: 'Sí, es el trámite oficial. Apúrate, que expira hoy.',
        hora: '11:22'
      }
    ],
    esPhishing: true,
    senal: 'El dominio bono2026-chile.info no pertenece al Estado de Chile. Los beneficios estatales se consultan en gob.cl o en los canales oficiales, nunca desde un enlace .info recibido por SMS. Además, el mensaje te presiona con un plazo.',
    refuerzo: 'Los bonos estatales se consultan en gob.cl, no en links de SMS.'
  },
  {
    id: 'sms-04',
    canal: 'sms',
    remitenteVisible: '+56 9 5555 0202',
    numero: '+56 9 5555 0202',
    tipoRemitente: 'número desconocido',
    fecha: 'Hoy, 12:05',
    horaCorta: '12:05',
    fragmento: 'Soy del equipo de WhatsApp. Envíame el código de 6 dígitos para proteger tu cuenta.',
    noLeido: true,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Hola, soy del equipo de WhatsApp. Detectamos un acceso extraño en tu cuenta.',
        hora: '12:05'
      },
      {
        de: 'ellos',
        texto: 'Envíame el código de 6 dígitos que acabas de recibir para protegerla. Es urgente.',
        hora: '12:06'
      }
    ],
    esPhishing: true,
    senal: 'El soporte de WhatsApp nunca escribe desde un número desconocido para pedir el código de verificación. Ese código es la llave de tu cuenta: si lo compartes, pueden robártela.',
    refuerzo: 'El código de 6 dígitos es la llave de tu cuenta: no se comparte con nadie.'
  },
  {
    id: 'sms-05',
    canal: 'sms',
    remitenteVisible: 'WhatsApp',
    numero: null,
    tipoRemitente: 'alfanumérico',
    fecha: 'Hoy, 12:07',
    horaCorta: '12:07',
    fragmento: 'Tu código es 482-193. No lo compartas con nadie.',
    noLeido: false,
    mensajes: [
      {
        de: 'ellos',
        texto: 'Tu código es 482-193. No lo compartas con nadie. Si no lo solicitaste, ignora este mensaje.',
        hora: '12:07'
      }
    ],
    esPhishing: false,
    senal: 'El mensaje solo entrega el código que tú solicitaste y no pide nada más. La regla segura es no compartirlo: ni el soporte ni un conocido deben pedírtelo.',
    refuerzo: 'El código llega para ti, no para reenviarlo. Si alguien te lo pide, es una trampa.'
  },
  {
    id: 'sms-06',
    canal: 'sms',
    remitenteVisible: 'BancoEstado',
    numero: null,
    tipoRemitente: 'alfanumérico',
    fecha: 'Hoy, 13:32',
    horaCorta: '13:32',
    fragmento: 'Compra por $12.500 en FALABELLA. Si no la reconoces, revisa la app oficial.',
    noLeido: false,
    mensajes: [
      {
        de: 'ellos',
        texto: 'BancoEstado: compra por $12.500 en FALABELLA con tu CuentaRUT. Si no la reconoces, revisa la app oficial de BancoEstado.',
        hora: '13:32'
      }
    ],
    esPhishing: false,
    senal: 'El mensaje no pide datos ni incluye enlaces y te deriva a la app oficial. Aun así, el nombre del remitente puede falsificarse: si dudas, verifica la compra dentro de la app.',
    refuerzo: 'Si no reconoces una compra, abre la app oficial; no uses enlaces ni números del mensaje.'
  }
];
