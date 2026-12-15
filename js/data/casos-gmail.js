/* ============================================================
   Casos de CORREO (Gmail) — 10 casos ficticios
   Todos los enlaces son inertes: href="#" + data-url.
   ============================================================ */

window.CASOS_GMAIL = [
  {
    id: 'gmail-01',
    canal: 'gmail',
    remitenteVisible: 'BancoEstado',
    remitenteEmail: 'noreply@publimailer.com',
    asunto: 'Bono Digital Pendiente: Asignación Escolar 2026',
    fecha: '10:32 (hace 2 horas)',
    horaCorta: '10:32',
    fragmento: 'Hemos detectado un bono pendiente a su nombre. Valide sus datos antes de las 23:59.',
    marca: 'be',
    noLeido: true,
    cuerpoHTML: `
      <p>Estimado(a) usuario(a):</p>
      <p>Hemos detectado un <strong>Bono Digital Pendiente</strong> a su nombre por un monto de <strong>$120.000</strong>, correspondiente a la Asignación Escolar 2026.</p>
      <p>Para evitar la pérdida del beneficio, valide sus datos antes de las <strong>23:59 de hoy</strong>:</p>
      <p><a href="#" class="inert-link cta" data-url="https://publimailer.com/bono-escolar-2026">Validar mi bono ahora</a></p>
      <p class="mail-note">Si no reconoce este trámite, ignore este correo.</p>
      <p>Atentamente,<br>Departamento de Beneficios<br><span class="fake-logo">BancoEstado</span></p>
    `,
    esPhishing: true,
    senal: 'El remitente real es noreply@publimailer.com, no un dominio de bancoestado.cl. Además, el correo pide validar un bono con un enlace y impone un plazo de horas: dos señales clásicas de phishing.',
    refuerzo: 'Ojo al charqui: el dominio real se lee antes de la primera barra. BancoEstado no gestiona bonos por correo.'
  },
  {
    id: 'gmail-02',
    canal: 'gmail',
    remitenteVisible: 'BancoEstado',
    remitenteEmail: 'notificaciones@bancoestado.cl',
    asunto: 'Cartola mensual disponible',
    fecha: '09:15 (hace 3 horas)',
    horaCorta: '09:15',
    fragmento: 'Su cartola mensual de CuentaRUT ya está disponible en la app oficial.',
    marca: 'be',
    noLeido: false,
    cuerpoHTML: `
      <p>Estimado(a) cliente:</p>
      <p>Su cartola mensual de <strong>CuentaRUT</strong> ya está disponible en la app oficial de BancoEstado.</p>
      <p>Puede revisarla ingresando directamente a la aplicación, sin necesidad de usar enlaces de correo.</p>
      <p>Este mensaje no solicita datos personales ni claves.</p>
      <p>Atentamente,<br><span class="fake-logo">BancoEstado</span></p>
    `,
    esPhishing: false,
    senal: 'notificaciones@bancoestado.cl pertenece al dominio oficial y el correo no incluye enlaces ni solicita datos. La cartola se consulta entrando a la app o escribiendo la dirección a mano.',
    refuerzo: 'Un correo legítimo informa, pero no te apura ni te pide la clave.'
  },
  {
    id: 'gmail-03',
    canal: 'gmail',
    remitenteVisible: 'Chilexpress Soporte',
    remitenteEmail: 'entrega@nebularionion.com',
    asunto: 'Entrega suspendida: paquete retenido',
    fecha: '11:48 (hace 45 minutos)',
    horaCorta: '11:48',
    fragmento: 'Su paquete CHX-884219 no pudo ser entregado. Pague la tasa de reenvío para reprogramar.',
    marca: 'chx',
    noLeido: true,
    cuerpoHTML: `
      <p>Su paquete con código <strong>CHX-884219</strong> no pudo ser entregado.</p>
      <p>Motivo: <strong>dirección incompleta</strong>. Para reprogramar la entrega, confirme sus datos y pague la tasa de reenvío de <strong>$2.450</strong>.</p>
      <p><a href="#" class="inert-link cta" data-url="https://nebularionion.com/pago-chx">Reprogramar entrega</a></p>
      <p>Centro de Distribución Chilexpress</p>
    `,
    esPhishing: true,
    senal: 'El dominio nebularionion.com no es chilexpress.cl. El mensaje inventa un paquete retenido y pide un pago por un enlace; Chilexpress no cobra reenvíos por correo.',
    refuerzo: 'Si el paquete está retenido y te piden pagar por un link, desconfía: verifica en la app oficial.'
  },
  {
    id: 'gmail-04',
    canal: 'gmail',
    remitenteVisible: 'Chilexpress',
    remitenteEmail: 'notificaciones@chilexpress.cl',
    asunto: 'Su envío está en camino',
    fecha: '08:20 (hace 5 horas)',
    horaCorta: '08:20',
    fragmento: 'Tu envío CHX-772104 llegará hoy entre 14:00 y 18:00.',
    marca: 'chx',
    noLeido: false,
    cuerpoHTML: `
      <p>Hola,</p>
      <p>Tu envío <strong>CHX-772104</strong> está en camino y llegará hoy entre <strong>14:00 y 18:00</strong>.</p>
      <p>Puedes revisar el estado desde la app oficial o en chilexpress.cl, ingresando el número de seguimiento.</p>
      <p>No compartas tus claves. Chilexpress no solicita pagos por correo.</p>
    `,
    esPhishing: false,
    senal: 'notificaciones@chilexpress.cl es el dominio oficial y el mensaje no pide datos ni pagos. Aun así, confirma el seguimiento desde la app o la web oficial.',
    refuerzo: 'El dominio correcto no basta: entra siempre desde la app o escribiendo la dirección.'
  },
  {
    id: 'gmail-05',
    canal: 'gmail',
    remitenteVisible: 'Free Fire Soporte',
    remitenteEmail: 'soporte@freefire-premios.xyz',
    asunto: 'Ganaste 10.000 diamantes',
    fecha: '12:03 (hace 20 minutos)',
    horaCorta: '12:03',
    fragmento: 'Fuiste seleccionado para recibir 10.000 diamantes. Reclama en los próximos 30 minutos.',
    marca: 'ff',
    noLeido: true,
    cuerpoHTML: `
      <p>¡Felicidades, jugador!</p>
      <p>Fuiste seleccionado para recibir <strong>10.000 diamantes gratis</strong> por el aniversario de Free Fire.</p>
      <p>Para acreditarlos, inicia sesión con tu ID y contraseña en el siguiente enlace:</p>
      <p><a href="#" class="inert-link cta" data-url="https://freefire-premios.xyz/reclamar">Reclamar mis 10.000 diamantes</a></p>
      <p class="mail-note">Oferta válida por 30 minutos.</p>
    `,
    esPhishing: true,
    senal: 'freefire-premios.xyz no es un dominio oficial de Garena/Free Fire. Ningún juego legítimo pide tu contraseña para entregar diamantes, y la urgencia de 30 minutos busca que no verifiques.',
    refuerzo: 'Los diamantes gratis con contraseña no existen. Nunca entregues tus credenciales.'
  },
  {
    id: 'gmail-06',
    canal: 'gmail',
    remitenteVisible: 'Free Fire',
    remitenteEmail: 'no-reply@freefiremobile.com',
    asunto: 'Actualización disponible: versión 2.104',
    fecha: 'Ayer, 18:40',
    horaCorta: '18:40',
    fragmento: 'La actualización 2.104 ya está disponible. Incluye correcciones de rendimiento.',
    marca: 'ff',
    noLeido: false,
    cuerpoHTML: `
      <p>Jugador,</p>
      <p>La <strong>actualización 2.104</strong> ya está disponible. Incluye correcciones de rendimiento y mejoras en el modo Battle Royale.</p>
      <p>Actualiza desde la tienda oficial de aplicaciones de tu dispositivo. No compartas tu contraseña con nadie.</p>
      <p>Equipo de Free Fire</p>
    `,
    esPhishing: false,
    senal: 'El correo no incluye enlaces, no pide credenciales y remite a la tienda oficial de aplicaciones. Una actualización real se instala desde la tienda, no desde un formulario.',
    refuerzo: 'Actualiza solo desde la tienda oficial de tu dispositivo.'
  },
  {
    id: 'gmail-07',
    canal: 'gmail',
    remitenteVisible: 'Instagram Security',
    remitenteEmail: 'security@instagram-verify.top',
    asunto: 'Tu cuenta será eliminada en 24 horas',
    fecha: '13:10 (hace 12 minutos)',
    horaCorta: '13:10',
    fragmento: 'Actividad sospechosa detectada. Confirma tu contraseña para apelar la eliminación.',
    marca: 'ig',
    noLeido: true,
    cuerpoHTML: `
      <p>Hola,</p>
      <p>Tu cuenta de Instagram será <strong>eliminada en 24 horas</strong> por actividad sospechosa.</p>
      <p>Para apelar, confirma tu identidad y tu contraseña aquí:</p>
      <p><a href="#" class="inert-link cta" data-url="https://instagram-verify.top/apelar">Apelar la eliminación</a></p>
      <p class="mail-note">Si no completas el proceso, perderás tus fotos y mensajes.</p>
    `,
    esPhishing: true,
    senal: 'instagram-verify.top no es instagram.com. El mensaje amenaza con eliminar la cuenta y pide la contraseña: Meta no solicita claves por correo ni da 24 horas para apelar por un enlace.',
    refuerzo: 'La amenaza de eliminar la cuenta en 24 horas es presión, no una notificación real.'
  },
  {
    id: 'gmail-08',
    canal: 'gmail',
    remitenteVisible: 'Instagram',
    remitenteEmail: 'security@mail.instagram.com',
    asunto: 'Nuevo inicio de sesión en tu cuenta',
    fecha: 'Ayer, 21:08',
    horaCorta: '21:08',
    fragmento: 'Detectamos un nuevo inicio de sesión desde un dispositivo Android en Santiago.',
    marca: 'ig',
    noLeido: false,
    cuerpoHTML: `
      <p>Hola,</p>
      <p>Detectamos un nuevo inicio de sesión en tu cuenta desde un dispositivo <strong>Android</strong> en <strong>Santiago, Chile</strong>.</p>
      <p>Si fuiste tú, no necesitas hacer nada. Si no reconoces esta actividad, cambia tu contraseña desde la app oficial de Instagram y revisa tus sesiones activas.</p>
      <p>Por seguridad, nunca te pediremos tu contraseña por correo.</p>
    `,
    esPhishing: false,
    senal: 'security@mail.instagram.com es un dominio oficial de Instagram. El correo no pide contraseña ni enlaces: te indica revisar la actividad desde la app.',
    refuerzo: 'Un aviso de inicio de sesión no necesita tu contraseña para ayudarte.'
  },
  {
    id: 'gmail-09',
    canal: 'gmail',
    remitenteVisible: 'Falabella CyberMonday',
    remitenteEmail: 'ofertas@falabella-black.xyz',
    asunto: 'CyberMonday 90% de descuento exclusivo',
    fecha: '14:02 (hace 5 minutos)',
    horaCorta: '14:02',
    fragmento: 'Reserva tu cupón de 90% de descuento. Necesitamos validar los datos de tu tarjeta.',
    marca: 'fal',
    noLeido: true,
    cuerpoHTML: `
      <p>¡CyberMonday exclusivo!</p>
      <p>Hasta <strong>90% de descuento</strong> en tecnología, solo por hoy. Para reservar tu cupón necesitamos validar tu tarjeta:</p>
      <p><a href="#" class="inert-link cta" data-url="https://falabella-black.xyz/checkout">Reservar mi descuento</a></p>
      <p class="mail-note">Ingresa número de tarjeta, fecha de vencimiento y CVV.</p>
    `,
    esPhishing: true,
    senal: 'falabella-black.xyz no es falabella.com. Un descuento del 90% y la solicitud de número de tarjeta, vencimiento y CVV son señales de robo de datos.',
    refuerzo: 'Las tiendas no regalan descuentos del 90% pidiendo el CVV.'
  },
  {
    id: 'gmail-10',
    canal: 'gmail',
    remitenteVisible: 'Falabella',
    remitenteEmail: 'newsletter@falabella.com',
    asunto: 'Nuevas ofertas en tecnología',
    fecha: 'Ayer, 16:25',
    horaCorta: '16:25',
    fragmento: 'Ya están disponibles las nuevas ofertas en tecnología. Revisa modelos y precios.',
    marca: 'fal',
    noLeido: false,
    cuerpoHTML: `
      <p>Hola,</p>
      <p>Ya están disponibles las nuevas ofertas en tecnología. Revisa modelos y precios en falabella.com.</p>
      <p><a href="#" class="inert-link" data-url="https://www.falabella.com/falabella-cl/category/tecnologia">Ver ofertas en tecnología</a></p>
      <p class="mail-note">Este correo es informativo. Nunca solicitamos tu clave ni el CVV de tu tarjeta por correo.</p>
    `,
    esPhishing: false,
    senal: 'newsletter@falabella.com pertenece al dominio oficial y el enlace apunta a falabella.com. El correo no pide contraseña ni datos de tarjeta; aun así, escribe la dirección a mano si tienes dudas.',
    refuerzo: 'Aunque el remitente sea correcto, no entregues datos de tarjeta por correo.'
  }
];
