/* ============================================================
   Ojo de Halcón Chile — app.js
   Motor de la simulación: pieles, listas, detalle, veredictos,
   puntaje persistente, enlaces inertes y modales accesibles.
   Sin frameworks, sin red, sin dependencias.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Configuración ---------- */

  const CANALES = ['gmail', 'sms', 'whatsapp', 'instagram', 'freefire', 'bancoestado'];

  const DATA = {
    gmail: Array.isArray(window.CASOS_GMAIL) ? window.CASOS_GMAIL : [],
    sms: Array.isArray(window.CASOS_SMS) ? window.CASOS_SMS : [],
    whatsapp: Array.isArray(window.CASOS_WHATSAPP) ? window.CASOS_WHATSAPP : [],
    instagram: Array.isArray(window.CASOS_INSTAGRAM) ? window.CASOS_INSTAGRAM : [],
    freefire: Array.isArray(window.CASOS_FREEFIRE) ? window.CASOS_FREEFIRE : [],
    bancoestado: Array.isArray(window.CASOS_BANCOESTADO) ? window.CASOS_BANCOESTADO : []
  };

  const CANAL_META = {
    gmail: { nombre: 'Correo', icono: '📧' },
    sms: { nombre: 'SMS', icono: '📩' },
    whatsapp: { nombre: 'WhatsApp', icono: '💬' },
    instagram: { nombre: 'Instagram', icono: '📸' },
    freefire: { nombre: 'Free Fire', icono: '🎮' },
    bancoestado: { nombre: 'BancoEstado', icono: '🏦' }
  };

  /* ---------- Iconos SVG propios (sin imágenes externas) ----------
     Cada piel reproduce la interfaz de las capturas de referencia con
     dibujos propios. Las marcas son solo ilustrativas y el contenido
     (textos, números y conversaciones) es ficticio. */

  const ICONOS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.6 16.6 4.4 4.4"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    chevLeft: '<path d="m15 5-7 7 7 7"/>',
    chevRight: '<path d="m9 5 7 7-7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    moreV: '<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',
    moreH: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    bell: '<path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8L6 17Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    share: '<circle cx="6" cy="12" r="2.4"/><circle cx="17" cy="6" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="m8.2 10.9 6.6-3.6M8.2 13.1l6.6 3.6"/>',
    reload: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    fwd: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8L12 3.5Z"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"/>',
    tune: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    person: '<circle cx="12" cy="8.2" r="3.6" fill="currentColor" stroke="none"/><path d="M4.5 20c.6-4 3.6-6.2 7.5-6.2s6.9 2.2 7.5 6.2Z" fill="currentColor" stroke="none"/>',
    arrowUp: '<path d="M12 19V6M6.5 11.5 12 6l5.5 5.5"/>',
    send: '<path d="M21 3 3 10.4l7.2 2.9L13 21l8-18Z"/><path d="m10.2 13.3 4.9-4.9"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    video: '<rect x="3" y="7" width="12" height="10" rx="2"/><path d="m15 11 6-3v8l-6-3z"/>',
    pencilSquare: '<path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="m15.5 4.5 4 4-7.5 7.5h-4v-4z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/><path d="M8.3 14.2c1 1.3 2.2 2 3.7 2s2.7-.7 3.7-2"/>',
    clip: '<path d="M20.2 11.4l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.3-8.3a3.3 3.3 0 0 1 4.7 4.7l-8.2 8.2a1.7 1.7 0 0 1-2.4-2.4l7.6-7.6"/>',
    paperPlane: '<path d="M21 3 3 10.5l7 3 3 7L21 3Z"/>',
    paperPlaneLine: '<path d="M21 3 3 10.5l7 3 3 7L21 3Z"/><path d="m10 13.5 5-5"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    iconBoxGmail: '<path d="M4 13 6.5 5h11L20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    draftDoc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3" fill="currentColor" stroke="none"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    envelope: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    report: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    snooze: '<circle cx="12" cy="13" r="7.5"/><path d="M9.5 11h5l-5 4h5M4 5l2-2M20 5l-2-2"/>',
    moveTo: '<path d="M4 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 10v5M9.5 13 12 15.5 14.5 13"/>',
    label: '<path d="M4 6h10l6 6-6 6H4z"/>',
    addTask: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.6 2.6L16 9.5"/>',
    iosSignal: '<rect x="2" y="15" width="3" height="5" rx="1" fill="currentColor" stroke="none"/><rect x="7" y="12" width="3" height="8" rx="1" fill="currentColor" stroke="none"/><rect x="12" y="8" width="3" height="12" rx="1" fill="currentColor" stroke="none"/><rect x="17" y="4" width="3" height="16" rx="1" fill="currentColor" stroke="none"/>',
    iosWifi: '<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.6 16a3.6 3.6 0 0 1 4.8 0"/><circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/>',
    iosBattery: '<rect x="2" y="8" width="17" height="9" rx="2.2"/><rect x="4" y="10" width="13" height="5" rx="1" fill="currentColor" stroke="none"/><path d="M21 10.5v4" stroke-width="2.4"/>',
    waChats: '<path d="M20 11.5a7.5 7.5 0 0 1-11 6.7L4.5 19.5l1.3-4.2A7.5 7.5 0 1 1 20 11.5Z"/>',
    waStatus: '<circle cx="12" cy="12" r="8.5" stroke-dasharray="3.4 3.6"/>',
    waCommunity: '<circle cx="9" cy="8" r="3"/><path d="M3 19c.4-3 2.7-4.8 6-4.8s5.6 1.8 6 4.8"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.4c2.3.2 4 1.6 4.5 4"/>',
    waFilter: '<path d="M4 5h16l-6.5 7.5V19l-3-1.5v-5z"/>',
    igLogo: '<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none"/>',
    igHome: '<path d="M3 11.5 12 3.8l9 7.7V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    igReels: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3.5 8.5h17M8 3.5l2.5 5M14 3.5l2.5 5"/><path d="m10.5 12 4.5 2.6-4.5 2.6z" fill="currentColor"/>',
    igHeart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/>',
    igThreads: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.6 7.2"/>',
    igInfo: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r="1.1" fill="currentColor" stroke="none"/>',
    igExpand: '<path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5"/>',
    igPlaneCircle: '<circle cx="12" cy="12" r="9.5"/><path d="m7.5 10.5 10-3.5-2.3 9-3-2.4-4.7-3.1Z"/><path d="m12.2 13.6 2.6-6.2"/>',
    ffChat: '<path d="M3 5.5A1.5 1.5 0 0 1 4.5 4h9A1.5 1.5 0 0 1 15 5.5v6a1.5 1.5 0 0 1-1.5 1.5H8l-3.5 2.8V13h0A1.5 1.5 0 0 1 3 11.5z" fill="currentColor" stroke="none"/><path d="M17 8.5h1.5A1.5 1.5 0 0 1 20 10v5a1.5 1.5 0 0 1-1.5 1.5H18v2.7l-3.2-2.7H10a1.5 1.5 0 0 1-1.4-1H14a3 3 0 0 0 3-3z" fill="currentColor" stroke="none"/>',
    beHome: '<path d="M3 11.5 12 4l9 7.5H18V20h-4v-5h-4v5H6v-8.5z" fill="currentColor" stroke="none"/>',
    beProducts: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M4 15V5a1 1 0 0 1 1-1h10"/>',
    beTransfer: '<path d="M4 9h15M15 5l4 4-4 4M20 15H5M9 11l-4 4 4 4"/>',
    bePay: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M14.8 9.2c-.6-.8-1.6-1.2-2.8-1.2-1.6 0-2.8.8-2.8 2s1 1.7 2.8 2 3 .8 3 2-1.2 2-3 2c-1.3 0-2.4-.5-3-1.4"/>',
    bePagoRut: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="5" height="5" rx="1" stroke-dasharray="2 1.6"/>'
  };

  const ICONOS_COMPLETOS = {
    waLogo: '<svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#25d366" d="M12 2.2a9.6 9.6 0 0 0-8.3 14.4L2.4 21.6l5.2-1.3A9.6 9.6 0 1 0 12 2.2Z"/><path fill="#fff" d="M8.8 7.4c.2-.4.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.8 1.8c.1.3.1.5 0 .7l-.5.7c-.1.2-.2.3 0 .6a7 7 0 0 0 2.7 2.4c.2.1.4.1.6-.1l.6-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .4-.2 1.4-.9 1.9-.5.4-1.2.6-1.8.6-.5 0-2.3-.2-4.3-1.9-2-1.6-2.8-3.5-2.9-4.1-.1-.6 0-1.5.4-2Z"/></svg>',
    beMark: '<svg class="ico-svg" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="2.5" fill="#e2001a"/><path d="M0 27h40v13H0z" fill="#f68b1f"/><path d="M0 18h22L0 29z" fill="#f9b233"/><path d="M11 5h15v24H11z" fill="#f68b1f"/><path d="m11 5 7.5-4L26 5z" fill="#fff"/><path d="M16 11h5v18h-5z" fill="#fff"/><path d="M5 21h6v8H5z" fill="#fff"/><path d="M0 35h40v5H0z" fill="#0055b8"/></svg>',
    gmLogo: '<svg class="ico-svg" viewBox="0 0 52 36" aria-hidden="true" focusable="false"><path fill="none" stroke="#4285f4" stroke-width="6" d="M6 33V10"/><path fill="none" stroke="#34a853" stroke-width="6" d="M46 33V10"/><path fill="none" stroke="#ea4335" stroke-width="6" d="M6 10 26 27"/><path fill="none" stroke="#fbbc04" stroke-width="6" d="M46 10 26 27"/></svg>'
  };

  const TONOS_AVATAR = 8;

  function icono(nombre) {
    if (ICONOS_COMPLETOS[nombre]) return ICONOS_COMPLETOS[nombre];
    const interior = ICONOS[nombre] || 'circle cx="12" cy="12" r="8"';
    return '<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + interior + '</svg>';
  }

  function inyectarIconos(raiz) {
    $$('[data-icon]', raiz || document).forEach(function (nodo) {
      if (nodo.getAttribute('data-icon-ready') === '1') return;
      nodo.innerHTML = icono(nodo.getAttribute('data-icon'));
      nodo.setAttribute('data-icon-ready', '1');
    });
  }

  function tonoAvatar(nombre) {
    const texto = String(nombre || '');
    let hash = 0;
    for (let i = 0; i < texto.length; i += 1) {
      hash = (hash * 31 + texto.charCodeAt(i)) % 1000003;
    }
    return 'avc-' + (hash % TONOS_AVATAR);
  }

  /* Convierte URLs del texto en enlaces inertes (clic = mostrar URL real). */
  function enlazarTexto(texto) {
    const escapado = escapar(texto == null ? '' : texto);
    return escapado.replace(/https?:\/\/[^\s<]+/g, function (url) {
      let limpia = url;
      let cola = '';
      while (/[.,;:!?)]$/.test(limpia)) {
        cola = limpia.slice(-1) + cola;
        limpia = limpia.slice(0, -1);
      }
      return '<a class="msg-link" href="#" data-url="' + limpia + '" rel="nofollow noopener">' + limpia + '</a>' + cola;
    });
  }

  function textoMensaje(mensaje) {
    let html = enlazarTexto(mensaje.texto || '');
    const enlace = mensaje.enlace && mensaje.enlace.url ? mensaje.enlace.url : '';
    if (enlace && String(mensaje.texto || '').indexOf(enlace) === -1) {
      html += '<br><a class="msg-link" href="#" data-url="' + escapar(enlace) + '" rel="nofollow noopener">' + escapar(enlace) + '</a>';
    }
    return html;
  }

  function beLogo(variante) {
    return '<span class="be-logo ' + (variante || '') + '">' +
      '<span class="be-logo__mark" aria-hidden="true">' + icono('beMark') + '</span>' +
      '<span class="be-logo__word">BancoEstado</span></span>';
  }

  const PLACEHOLDERS = {
    gmail: {
      icono: '📬',
      titulo: 'Selecciona un correo',
      texto: 'Revisa remitente, dirección real, enlaces y tono del mensaje antes de decidir.'
    },
    sms: {
      icono: '💬',
      titulo: 'Selecciona una conversación',
      texto: 'Los mensajes son ficticios. Revisa el remitente, el enlace y lo que te piden.'
    },
    whatsapp: {
      icono: '💬',
      titulo: 'Elige un chat',
      texto: 'Fíjate en el número, el contexto y cualquier pedido de dinero, claves o datos.'
    },
    instagram: {
      icono: '📩',
      titulo: 'Selecciona un mensaje',
      texto: 'Los anillos de historia, usuarios y mensajes son parte de la simulación.',
      oscuro: true
    },
    freefire: {
      icono: '🎮',
      titulo: 'Selecciona una conversación',
      texto: 'Ningún premio real se reclama con tu contraseña ni con datos de tarjeta.',
      oscuro: true
    },
    bancoestado: {
      icono: '🏦',
      titulo: 'Selecciona un aviso',
      texto: 'Un banco real no te pide la clave por un enlace. Verifica siempre desde la app oficial.'
    }
  };

  const STORAGE_KEY = 'ojo-halcon-chile:v1';
  const TOTAL = CANALES.reduce(function (suma, canal) {
    return suma + DATA[canal].length;
  }, 0);

  const DETALLE_ID = {
    gmail: 'gmail-detail',
    sms: 'sms-detail',
    whatsapp: 'wa-detail',
    instagram: 'ig-detail',
    freefire: 'ff-detail',
    bancoestado: 'be-detail'
  };

  const TITULO_ID = {
    gmail: 'gmail-detail-title',
    sms: 'sms-detail-title',
    whatsapp: 'wa-detail-title',
    instagram: 'ig-detail-title',
    freefire: 'ff-detail-title',
    bancoestado: 'be-detail-title'
  };

  /* ---------- Estado ---------- */

  const state = {
    canal: 'gmail',
    abierto: { gmail: null, sms: null, whatsapp: null, instagram: null, freefire: null, bancoestado: null },
    respuestas: cargarRespuestas(),
    leidos: new Set(),
    modalActivo: null,
    modalDismissible: true,
    ultimoFoco: null,
    feedbackCaso: null,
    toastTimer: null
  };

  /* ---------- Utilidades ---------- */

  const $ = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  const $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  function casosDe(canal) {
    return Array.isArray(DATA[canal]) ? DATA[canal] : [];
  }

  function casoPorId(canal, id) {
    return casosDe(canal).find(function (caso) {
      return caso.id === id;
    }) || null;
  }

  function indiceCaso(canal, id) {
    return casosDe(canal).findIndex(function (caso) {
      return caso.id === id;
    }) + 1;
  }

  function escapar(texto) {
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, function (caracter) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[caracter];
    });
  }

  function iniciales(nombre) {
    const limpio = String(nombre == null ? '' : nombre)
      .replace(/^@/, '')
      .replace(/\+/g, '')
      .trim();

    if (!limpio) return '?';

    const soloDigitos = limpio.replace(/\D/g, '');
    if (soloDigitos.length >= 2 && /^\+?\d/.test(limpio)) {
      return soloDigitos.slice(-2);
    }

    const palabras = limpio
      .replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 ]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (!palabras.length) return '?';
    if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase();
    return (palabras[0].charAt(0) + palabras[1].charAt(0)).toUpperCase();
  }

  function marcaAvatar(caso) {
    if (caso.marca) return caso.marca;

    const nombre = String(caso.remitenteVisible || '').toLowerCase();
    if (nombre.indexOf('bancoestado') !== -1) return 'be';
    if (nombre.indexOf('chilexpress') !== -1) return 'chx';
    if (nombre.indexOf('free fire') !== -1) return 'ff';
    if (nombre.indexOf('instagram') !== -1 || nombre.indexOf('meta') !== -1) return 'ig';
    if (nombre.indexOf('falabella') !== -1) return 'fal';
    if (nombre.indexOf('whatsapp') !== -1) return 'wa';
    if (nombre.indexOf('gobierno') !== -1) return 'gov';
    return 'unknown';
  }

  function esNoLeido(caso) {
    return Boolean(caso.noLeido) && !state.leidos.has(caso.id) && !state.respuestas[caso.id];
  }

  function respuestaDe(caso) {
    return state.respuestas[caso.id] || null;
  }

  function contarResueltos(canal) {
    return casosDe(canal).filter(function (caso) {
      return Boolean(state.respuestas[caso.id]);
    }).length;
  }

  function contarAciertos() {
    return Object.keys(state.respuestas).filter(function (id) {
      return state.respuestas[id] && state.respuestas[id].correcto === true;
    }).length;
  }

  function totalResueltos() {
    return Object.keys(state.respuestas).length;
  }

  function nombreCanal(canal) {
    return CANAL_META[canal] ? CANAL_META[canal].nombre : canal;
  }

  function detalleId(canal) {
    return DETALLE_ID[canal] || canal + '-detail';
  }

  function tituloId(canal) {
    return TITULO_ID[canal] || canal + '-detail-title';
  }

  function textoEstado(caso) {
    const respuesta = respuestaDe(caso);
    if (!respuesta) return '';
    return '<span class="case-status ' + (respuesta.correcto ? 'case-status--ok' : 'case-status--bad') + '">' +
      (respuesta.correcto ? 'Acierto' : 'Revisado') +
      '</span>';
  }

  function etiquetaResuelto(caso) {
    const respuesta = respuestaDe(caso);
    if (!respuesta) return '';
    return '<span class="case-row__foot">' + textoEstado(caso) + '</span>';
  }

  function ariaCaso(caso) {
    const respuesta = respuestaDe(caso);
    const leido = esNoLeido(caso) ? 'No leído' : 'Leído';
    return [
      caso.remitenteVisible || '',
      caso.asunto || caso.titulo || caso.fragmento || '',
      leido,
      respuesta ? 'Resuelto' : 'Sin resolver'
    ].join('. ');
  }

  function marcaEntrenamiento(tipo) {
    return '<p class="training-mark">' + escapar(tipo) + ' DE ENTRENAMIENTO — NO ES REAL</p>';
  }

  function barraVeredicto(caso, pregunta, opciones) {
    const opcionesFinales = opciones || {};
    const indice = indiceCaso(caso.canal, caso.id);
    const total = casosDe(caso.canal).length;
    const esFreeFire = Boolean(opcionesFinales.freefire);
    return '<div class="verdict-bar">' +
      '<p class="verdict-bar__prompt"><span>' + escapar(pregunta) + '</span><span>Caso ' + indice + ' de ' + total + '</span></p>' +
      '<button class="verdict-btn verdict-btn--legit" type="button" data-responder="legitimo" data-canal="' + escapar(caso.canal) + '" data-caso="' + escapar(caso.id) + '" aria-label="Marcar como legítimo">' +
      (esFreeFire ? '✅ Confío' : '✅ Es legítimo') +
      '</button>' +
      '<button class="verdict-btn verdict-btn--phish" type="button" data-responder="phishing" data-canal="' + escapar(caso.canal) + '" data-caso="' + escapar(caso.id) + '" aria-label="Marcar como phishing">' +
      (esFreeFire ? '🚨 Desconfío' : '🚨 Es phishing') +
      '</button>' +
      '</div>';
  }

  function bannerResuelto(caso, respuesta) {
    const era = caso.esPhishing ? 'phishing' : 'legítimo';
    const titulo = respuesta.correcto ? 'Acierto: era ' + era : 'Era ' + era;
    return '<div class="resolved-banner ' + (respuesta.correcto ? 'resolved-banner--ok' : 'resolved-banner--bad') + '">' +
      '<span class="resolved-banner__icon" aria-hidden="true">' + (respuesta.correcto ? '✅' : '🚨') + '</span>' +
      '<div>' +
      '<strong>' + escapar(titulo) + '</strong>' +
      '<p>Tu respuesta: ' + (respuesta.eleccion === 'phishing' ? 'phishing' : 'legítimo') + '. ' +
      (respuesta.correcto ? 'Sumaste un acierto.' : 'Revisa la señal y sigue con el siguiente caso.') + '</p>' +
      '<button class="resolved-banner__btn" type="button" data-explicar="' + escapar(caso.id) + '" data-canal="' + escapar(caso.canal) + '">Ver la señal</button>' +
      '</div>' +
      '</div>';
  }

  function bloqueVeredicto(caso, pregunta, opciones) {
    const respuesta = respuestaDe(caso);
    return respuesta ? bannerResuelto(caso, respuesta) : barraVeredicto(caso, pregunta, opciones);
  }

  function placeholderHTML(canal) {
    const datos = PLACEHOLDERS[canal] || { icono: '📄', titulo: 'Selecciona un caso', texto: '' };
    return '<div class="empty-state ' + (datos.oscuro ? 'empty-state--dark' : '') + '">' +
      '<span class="empty-state__icon" aria-hidden="true">' + datos.icono + '</span>' +
      '<h2>' + escapar(datos.titulo) + '</h2>' +
      '<p>' + escapar(datos.texto) + '</p>' +
      '</div>';
  }

  function igEmptyHTML() {
    return '<div class="ig-empty">' +
      '<div class="ig-empty__top"><span class="ig-empty__expand" aria-hidden="true">' + icono('igExpand') + '</span></div>' +
      '<div class="ig-empty__body">' +
      '<span class="ig-empty__icon" aria-hidden="true">' + icono('igPlaneCircle') + '</span>' +
      '<h2>Tus mensajes</h2>' +
      '<p>Envía fotos y mensajes privados a un amigo o un grupo.</p>' +
      '<button class="ig-empty__btn" type="button" data-demo="Enviar mensaje está desactivado en el simulador: elige una conversación de la lista.">Enviar mensaje</button>' +
      '</div>' +
      '</div>';
  }

  /* ---------- Persistencia ---------- */

  function cargarRespuestas() {
    try {
      const crudo = window.localStorage.getItem(STORAGE_KEY);
      if (!crudo) return {};
      const parseado = JSON.parse(crudo);
      const respuestas = parseado && parseado.answers ? parseado.answers : {};
      const limpias = {};

      Object.keys(respuestas).forEach(function (id) {
        const valor = respuestas[id];
        if (!valor || typeof valor.correcto !== 'boolean') return;
        if (valor.eleccion !== 'phishing' && valor.eleccion !== 'legitimo') return;
        limpias[id] = {
          eleccion: valor.eleccion,
          correcto: valor.correcto,
          ts: typeof valor.ts === 'number' ? valor.ts : 0
        };
      });

      return limpias;
    } catch (error) {
      return {};
    }
  }

  function guardarRespuestas() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        answers: state.respuestas,
        updatedAt: new Date().toISOString()
      }));
    } catch (error) {
      /* localStorage puede estar bloqueado en algunos navegadores. El simulador sigue funcionando. */
    }
  }

  function borrarRespuestasGuardadas() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      /* Sin persistencia disponible. */
    }
  }

  function limpiarRespuestasInvalidas() {
    const idsValidos = new Set();
    CANALES.forEach(function (canal) {
      casosDe(canal).forEach(function (caso) {
        idsValidos.add(caso.id);
      });
    });

    let cambio = false;
    Object.keys(state.respuestas).forEach(function (id) {
      if (!idsValidos.has(id)) {
        delete state.respuestas[id];
        cambio = true;
      }
    });

    if (cambio) guardarRespuestas();
  }

  /* ---------- Interfaz global ---------- */

  function actualizarPuntaje() {
    const aciertos = contarAciertos();
    const resueltos = totalResueltos();
    const valor = $('#score-value');
    const total = $('#score-total');
    const contenedor = $('.score');

    if (valor) valor.textContent = String(aciertos);
    if (total) total.textContent = String(TOTAL);
    if (contenedor) {
      contenedor.setAttribute('aria-label', 'Aciertos: ' + aciertos + ' de ' + TOTAL + '. Casos resueltos: ' + resueltos + ' de ' + TOTAL + '.');
      contenedor.setAttribute('title', resueltos + ' de ' + TOTAL + ' casos resueltos');
    }
  }

  function actualizarProgreso(canal) {
    const elemento = document.getElementById(canal + '-progress');
    if (!elemento) return;
    const total = casosDe(canal).length;
    const resueltos = contarResueltos(canal);
    elemento.textContent = canal === 'gmail'
      ? resueltos + ' de ' + total + ' resueltos'
      : resueltos + ' de ' + total;
  }

  function medirChrome() {
    const chrome = $('#app-chrome');
    if (!chrome) return;
    const alto = Math.ceil(chrome.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--chrome-h', alto + 'px');
  }

  function iniciarMedicionChrome() {
    medirChrome();
    const chrome = $('#app-chrome');
    if (chrome && 'ResizeObserver' in window) {
      const observador = new ResizeObserver(medirChrome);
      observador.observe(chrome);
    }
    window.addEventListener('resize', medirChrome);
    window.addEventListener('load', medirChrome);
    window.requestAnimationFrame(medirChrome);
  }

  /* ---------- Navegación entre canales ---------- */

  function activarCanal(canal, opciones) {
    const ajustes = opciones || {};
    if (CANALES.indexOf(canal) === -1) return;

    state.canal = canal;
    document.body.classList.remove.apply(document.body.classList, CANALES.map(function (item) {
      return 'skin-' + item;
    }));
    document.body.classList.add('skin-' + canal);
    document.body.setAttribute('data-canal', canal);

    $$('.tab').forEach(function (tab) {
      const activo = tab.getAttribute('data-canal') === canal;
      tab.classList.toggle('is-active', activo);
      tab.setAttribute('aria-selected', String(activo));
      tab.tabIndex = activo ? 0 : -1;
    });

    const tabActiva = document.getElementById('tab-' + canal);
    if (tabActiva && tabActiva.parentElement) {
      const nav = tabActiva.parentElement;
      if (nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left: Math.max(0, tabActiva.offsetLeft - 12), behavior: 'smooth' });
      }
    }

    $$('.skin').forEach(function (seccion) {
      const activo = seccion.getAttribute('data-canal') === canal;
      seccion.hidden = !activo;
      if (activo) seccion.setAttribute('data-vista', 'lista');
    });

    cerrarSidebarGmail();
    renderLista(canal);

    const abierto = state.abierto[canal];
    if (abierto && casoPorId(canal, abierto)) {
      renderDetalle(canal, abierto, { focus: false });
    } else {
      renderPlaceholder(canal);
    }

    actualizarPuntaje();

    if (ajustes.focusTab) {
      const tab = document.getElementById('tab-' + canal);
      if (tab) tab.focus({ preventScroll: true });
    }

    if (!ajustes.silent && window.matchMedia('(max-width: 900px)').matches) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------- Listas ---------- */

  function renderLista(canal) {
    if (canal === 'gmail') return renderGmailLista();
    if (canal === 'sms') return renderSmsLista();
    if (canal === 'whatsapp') return renderWhatsappLista();
    if (canal === 'instagram') return renderInstagramLista();
    if (canal === 'freefire') return renderFreefireLista();
    if (canal === 'bancoestado') return renderBancoestadoLista();
  }

  function renderPlaceholder(canal) {
    const contenedor = document.getElementById(detalleId(canal));
    if (!contenedor) return;
    if (canal === 'instagram') {
      contenedor.innerHTML = igEmptyHTML();
      return;
    }
    if (canal === 'whatsapp') {
      contenedor.innerHTML = '<div class="wa-empty">' +
        '<span class="wa-empty__logo" aria-hidden="true">' + icono('waLogo') + '</span>' +
        '<h2>Elige un chat para revisarlo</h2>' +
        '<p>Los chats son ficticios. Fíjate en el número, el contexto y cualquier pedido de dinero, claves o datos.</p>' +
        '</div>';
      return;
    }
    contenedor.innerHTML = placeholderHTML(canal);
  }

  function renderGmailLista() {
    const contenedor = document.getElementById('gmail-list');
    if (!contenedor) return;
    const casos = casosDe('gmail');

    if (!casos.length) {
      contenedor.innerHTML = '<div class="empty-state"><p>No se cargaron los correos de entrenamiento.</p></div>';
      return;
    }

    contenedor.innerHTML = casos.map(function (caso) {
      const noLeido = esNoLeido(caso);
      const respuesta = respuestaDe(caso);
      const activo = state.abierto.gmail === caso.id;
      return '<button type="button" class="case-row gmail-row ' +
        (noLeido ? 'is-unread' : 'is-read') + ' ' +
        (respuesta ? 'is-resolved' : '') + ' ' +
        (respuesta && !respuesta.correcto ? 'is-wrong' : '') + ' ' +
        (activo ? 'is-active' : '') + '" ' +
        'data-canal="gmail" data-caso="' + escapar(caso.id) + '" aria-label="' + escapar(ariaCaso(caso)) + '">' +
        '<span class="gmail-row__check" aria-hidden="true"></span>' +
        '<span class="gmail-row__star" aria-hidden="true">' + icono('star') + '</span>' +
        '<span class="case-row__main">' +
        '<span class="gmail-row__line">' +
        '<span class="case-row__name">' + escapar(caso.remitenteVisible) + '</span>' +
        '<span class="gmail-row__content"><span class="case-row__subject">' + escapar(caso.asunto) + '</span><span class="case-row__snippet"> - ' + escapar(caso.fragmento) + '</span></span>' +
        '<span class="case-row__time">' + escapar(caso.horaCorta) + '</span>' +
        '</span>' +
        etiquetaResuelto(caso) +
        '</span>' +
        '</button>';
    }).join('');

    const contador = document.getElementById('gmail-count');
    if (contador) contador.textContent = String(casos.length);
    actualizarProgreso('gmail');
  }

  function renderSmsLista() {
    const contenedor = document.getElementById('sms-list');
    if (!contenedor) return;
    const casos = casosDe('sms');

    if (!casos.length) {
      contenedor.innerHTML = '<div class="empty-state"><p>No se cargaron los SMS de entrenamiento.</p></div>';
      return;
    }

    contenedor.innerHTML = casos.map(function (caso) {
      const noLeido = esNoLeido(caso);
      const respuesta = respuestaDe(caso);
      const activo = state.abierto.sms === caso.id;
      return '<button type="button" class="case-row sms-row ' +
        (noLeido ? 'is-unread' : 'is-read') + ' ' +
        (respuesta ? 'is-resolved' : '') + ' ' +
        (respuesta && !respuesta.correcto ? 'is-wrong' : '') + ' ' +
        (activo ? 'is-active' : '') + '" ' +
        'data-canal="sms" data-caso="' + escapar(caso.id) + '" aria-label="' + escapar(ariaCaso(caso)) + '">' +
        (noLeido ? '<span class="sms-unread" aria-hidden="true"></span>' : '') +
        '<span class="ios-avatar ios-avatar--mono" aria-hidden="true">' + escapar(iniciales(caso.remitenteVisible)) + '</span>' +
        '<span class="case-row__main">' +
        '<span class="case-row__top"><span class="case-row__name">' + escapar(caso.remitenteVisible) + '</span><span class="case-row__time">' + escapar(caso.horaCorta) + '</span></span>' +
        '<span class="case-row__snippet">' + escapar(caso.fragmento) + '</span>' +
        etiquetaResuelto(caso) +
        '</span>' +
        '<span class="sms-row__chev" aria-hidden="true">' + icono('chevRight') + '</span>' +
        '</button>';
    }).join('');

    actualizarProgreso('sms');
  }

  function renderWhatsappLista() {
    const contenedor = document.getElementById('wa-list');
    if (!contenedor) return;
    const casos = casosDe('whatsapp');

    if (!casos.length) {
      contenedor.innerHTML = '<div class="empty-state"><p>No se cargaron los chats de entrenamiento.</p></div>';
      return;
    }

    contenedor.innerHTML = casos.map(function (caso) {
      const noLeido = esNoLeido(caso);
      const respuesta = respuestaDe(caso);
      const activo = state.abierto.whatsapp === caso.id;
      return '<button type="button" class="case-row wa-row ' +
        (noLeido ? 'is-unread' : 'is-read') + ' ' +
        (respuesta ? 'is-resolved' : '') + ' ' +
        (respuesta && !respuesta.correcto ? 'is-wrong' : '') + ' ' +
        (activo ? 'is-active' : '') + '" ' +
        'data-canal="whatsapp" data-caso="' + escapar(caso.id) + '" aria-label="' + escapar(ariaCaso(caso)) + '">' +
        '<span class="wa-avatar ' + tonoAvatar(caso.remitenteVisible) + '" aria-hidden="true">' + escapar(iniciales(caso.remitenteVisible)) + '</span>' +
        '<span class="case-row__main">' +
        '<span class="case-row__top"><span class="case-row__name">' + escapar(caso.remitenteVisible) + '</span><span class="case-row__time">' + escapar(caso.horaCorta) + '</span></span>' +
        '<span class="case-row__snippet">' + escapar(caso.fragmento) + '</span>' +
        etiquetaResuelto(caso) +
        '</span>' +
        (noLeido ? '<span class="wa-badge" aria-label="No leído">1</span>' : '') +
        '</button>';
    }).join('');

    actualizarProgreso('whatsapp');
  }

  function renderInstagramLista() {
    const contenedor = document.getElementById('ig-list');
    if (!contenedor) return;
    const casos = casosDe('instagram');

    if (!casos.length) {
      contenedor.innerHTML = '<div class="empty-state"><p>No se cargaron los mensajes de entrenamiento.</p></div>';
      return;
    }

    contenedor.innerHTML = casos.map(function (caso) {
      const noLeido = esNoLeido(caso);
      const respuesta = respuestaDe(caso);
      const activo = state.abierto.instagram === caso.id;
      const esNotificacion = caso.tipo === 'notificacion';
      const inicial = esNotificacion ? 'IG' : iniciales(caso.nombreMostrar || caso.remitenteVisible);
      const nombre = esNotificacion ? 'Instagram' : (caso.nombreMostrar || caso.remitenteVisible);
      const tono = esNotificacion ? 'avc-4' : tonoAvatar(caso.remitenteVisible);
      return '<button type="button" class="case-row ig-row ' +
        (noLeido ? 'is-unread' : 'is-read') + ' ' +
        (respuesta ? 'is-resolved' : '') + ' ' +
        (respuesta && !respuesta.correcto ? 'is-wrong' : '') + ' ' +
        (activo ? 'is-active' : '') + '" ' +
        'data-canal="instagram" data-caso="' + escapar(caso.id) + '" aria-label="' + escapar(ariaCaso(caso)) + '">' +
        '<span class="ig-avatar ' + tono + '" aria-hidden="true">' + escapar(inicial) + '</span>' +
        '<span class="case-row__main">' +
        '<span class="case-row__top"><span class="case-row__name">' + escapar(nombre) + '</span></span>' +
        '<span class="case-row__snippet">' + escapar(caso.fragmento) + ' · ' + escapar(caso.horaCorta) + '</span>' +
        (respuesta ? '<span class="case-row__foot">' + textoEstado(caso) + '</span>' : (caso.solicitud ? '<span class="case-row__foot"><span class="case-status case-status--pending">Solicitud</span></span>' : '')) +
        '</span>' +
        (noLeido ? '<span class="ig-unread" aria-label="No leído"></span>' : '') +
        '</button>';
    }).join('');

    actualizarProgreso('instagram');
  }

  function renderFreefireLista() {
    const contenedor = document.getElementById('ff-list');
    if (!contenedor) return;
    const casos = casosDe('freefire');

    if (!casos.length) {
      contenedor.innerHTML = '<div class="empty-state empty-state--dark"><p>No se cargaron las conversaciones de entrenamiento.</p></div>';
      return;
    }

    contenedor.innerHTML = casos.map(function (caso) {
      const noLeido = esNoLeido(caso);
      const respuesta = respuestaDe(caso);
      const activo = state.abierto.freefire === caso.id;
      const esSistema = /^(free fire|sistema)/i.test(String(caso.remitenteVisible || ''));
      return '<button type="button" class="case-row ff-row ' +
        (noLeido ? 'is-unread' : 'is-read') + ' ' +
        (respuesta ? 'is-resolved' : '') + ' ' +
        (respuesta && !respuesta.correcto ? 'is-wrong' : '') + ' ' +
        (activo ? 'is-active' : '') + '" ' +
        'data-canal="freefire" data-caso="' + escapar(caso.id) + '" aria-label="' + escapar(ariaCaso(caso)) + '">' +
        '<span class="ff-avatar ' + (esSistema ? 'ff-avatar--system' : '') + '" aria-hidden="true">' + escapar(iniciales(caso.remitenteVisible)) + '<span class="ff-online"></span></span>' +
        '<span class="case-row__main">' +
        '<span class="case-row__top"><span class="case-row__name">' + escapar(caso.remitenteVisible) + '</span><span class="case-row__time">' + escapar(caso.horaCorta) + '</span></span>' +
        '<span class="case-row__snippet">' + escapar(caso.titulo) + '</span>' +
        (respuesta ? '<span class="case-row__foot">' + textoEstado(caso) + '</span>' : '') +
        '</span>' +
        '</button>';
    }).join('');

    actualizarProgreso('freefire');
  }

  function renderBancoestadoLista() {
    const contenedor = document.getElementById('be-list');
    if (!contenedor) return;
    const casos = casosDe('bancoestado');
    const etiquetas = { login: 'Acceso', app: 'App' };

    if (!casos.length) {
      contenedor.innerHTML = '<div class="empty-state"><p>No se cargaron los avisos de entrenamiento.</p></div>';
      return;
    }

    contenedor.innerHTML = casos.map(function (caso) {
      const noLeido = esNoLeido(caso);
      const respuesta = respuestaDe(caso);
      const activo = state.abierto.bancoestado === caso.id;
      const esLogin = caso.tipo === 'login';
      return '<button type="button" class="case-row be-row ' +
        (noLeido ? 'is-unread' : 'is-read') + ' ' +
        (respuesta ? 'is-resolved' : '') + ' ' +
        (respuesta && !respuesta.correcto ? 'is-wrong' : '') + ' ' +
        (activo ? 'is-active' : '') + '" ' +
        'data-canal="bancoestado" data-caso="' + escapar(caso.id) + '" aria-label="' + escapar(ariaCaso(caso)) + '">' +
        '<span class="be-row__icon ' + (esLogin ? 'be-row__icon--login' : 'be-row__icon--app') + '" aria-hidden="true">' + icono(esLogin ? 'lock' : 'beHome') + '</span>' +
        '<span class="case-row__main">' +
        '<span class="case-row__top"><span class="case-row__name">' + escapar(caso.titulo) + '</span><span class="case-row__time">' + escapar(caso.horaCorta) + '</span></span>' +
        '<span class="case-row__snippet">' + escapar(caso.fragmento) + '</span>' +
        '<span class="case-row__foot"><span class="be-row__type">' + (etiquetas[caso.tipo] || 'Aviso') + '</span>' + textoEstado(caso) + '</span>' +
        '</span>' +
        '</button>';
    }).join('');

    actualizarProgreso('bancoestado');
  }

  /* ---------- Detalle ---------- */

  function renderDetalle(canal, id, opciones) {
    const ajustes = opciones || {};
    const caso = casoPorId(canal, id);
    const contenedor = document.getElementById(detalleId(canal));
    if (!caso || !contenedor) {
      renderPlaceholder(canal);
      return;
    }

    if (canal === 'gmail') renderGmailDetalle(caso, contenedor);
    else if (canal === 'sms') renderSmsDetalle(caso, contenedor);
    else if (canal === 'whatsapp') renderWhatsappDetalle(caso, contenedor);
    else if (canal === 'instagram') renderInstagramDetalle(caso, contenedor);
    else if (canal === 'freefire') renderFreefireDetalle(caso, contenedor);
    else if (canal === 'bancoestado') renderBancoestadoDetalle(caso, contenedor);

    const seccion = document.querySelector('.skin[data-canal="' + canal + '"]');
    if (seccion) seccion.setAttribute('data-vista', 'detalle');

    mejorarContenido(contenedor);
    inyectarIconos(contenedor);

    if (ajustes.focus !== false) {
      const titulo = contenedor.querySelector('[data-focus]');
      if (titulo) titulo.focus({ preventScroll: true });
    }
  }

  function mejorarContenido(contenedor) {
    $$('a[href]', contenedor).forEach(function (enlace) {
      enlace.setAttribute('href', '#');
      enlace.setAttribute('rel', 'nofollow noopener');
      enlace.removeAttribute('target');
      const url = enlace.getAttribute('data-url');
      if (url) enlace.setAttribute('title', 'Enlace inerte. URL real: ' + url);
    });

    $$('input, textarea', contenedor).forEach(function (campo) {
      campo.setAttribute('readonly', 'readonly');
      campo.setAttribute('autocomplete', 'off');
      campo.setAttribute('aria-readonly', 'true');
    });
  }

  function renderGmailDetalle(caso, contenedor) {
    contenedor.innerHTML = '<div class="gmail-detail">' +
      '<div class="gmail-detail-toolbar">' +
      '<button class="icon-btn gmail-back" type="button" data-volver aria-label="Volver a la lista de correos">' + icono('back') + '</button>' +
      '<div class="gmail-detail-tools">' +
      '<button class="icon-btn" type="button" data-demo="Archivar está desactivado en el simulador." aria-label="Archivar (demostración)">' + icono('archive') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Reportar spam está desactivado en el simulador." aria-label="Reportar spam (demostración)">' + icono('report') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Eliminar está desactivado en el simulador." aria-label="Eliminar (demostración)">' + icono('trash') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Marcar como no leído está desactivado en el simulador." aria-label="Marcar como no leído (demostración)">' + icono('envelope') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Posponer está desactivado en el simulador." aria-label="Posponer (demostración)">' + icono('snooze') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Mover está desactivado en el simulador." aria-label="Mover (demostración)">' + icono('moveTo') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Etiquetar está desactivado en el simulador." aria-label="Etiquetar (demostración)">' + icono('label') + '</button>' +
      '<button class="icon-btn" type="button" data-demo="Más opciones es decorativo en el simulador." aria-label="Más opciones (demostración)">' + icono('moreV') + '</button>' +
      '</div>' +
      '</div>' +
      '<article class="gmail-message">' +
      '<div class="gmail-subject-row">' +
      '<h2 class="gmail-subject" id="gmail-detail-title" data-focus tabindex="-1">' + escapar(caso.asunto) + '</h2>' +
      '<span class="gmail-star" aria-hidden="true">' + icono('star') + '</span>' +
      '</div>' +
      '<div class="gmail-from">' +
      '<span class="avatar av--' + escapar(marcaAvatar(caso)) + '" aria-hidden="true">' + escapar(iniciales(caso.remitenteVisible)) + '</span>' +
      '<div class="gmail-from__meta">' +
      '<div class="gmail-from__line"><span class="gmail-from__name">' + escapar(caso.remitenteVisible) + '</span>' +
      '<span class="gmail-from__address">&lt;' + escapar(caso.remitenteEmail || 'sin dirección') + '&gt;</span></div>' +
      '<div class="gmail-from__to">para mí (entrenamiento)</div>' +
      '</div>' +
      '<span class="gmail-from__date">' + escapar(caso.fecha) + '</span>' +
      '</div>' +
      '<div class="gmail-body">' + caso.cuerpoHTML + marcaEntrenamiento('CORREO') + '</div>' +
      '</article>' +
      bloqueVeredicto(caso, '¿Este correo es legítimo o phishing?') +
      '</div>';
  }

  function smsStatusbar() {
    return '<div class="sms-statusbar" aria-hidden="true">' +
      '<span class="sms-statusbar__time">09:41</span>' +
      '<span class="sms-island"></span>' +
      '<span class="sms-statusbar__icons">' +
      '<span class="sms-sig">' + icono('iosSignal') + '</span>' +
      '<span class="sms-wifi">' + icono('iosWifi') + '</span>' +
      '<span class="sms-batt">' + icono('iosBattery') + '</span>' +
      '</span>' +
      '</div>';
  }

  function burbujaSms(mensaje) {
    const saliente = mensaje.de === 'yo';
    const hora = mensaje.hora ? ', ' + mensaje.hora : '';
    return '<div class="sms-bubble sms-bubble--' + (saliente ? 'out' : 'in') + '">' +
      '<p>' + textoMensaje(mensaje) + '</p>' +
      '<span class="sr-only">' + (saliente ? 'Mensaje enviado' : 'Mensaje recibido') + escapar(hora) + '</span>' +
      '</div>';
  }

  function renderSmsDetalle(caso, contenedor) {
    contenedor.innerHTML = '<div class="sms-chat">' +
      '<div class="sms-phone-wrap">' +
      '<div class="sms-device">' +
      '<div class="sms-screen">' +
      smsStatusbar() +
      '<header class="sms-chat-head">' +
      '<button class="sms-back" type="button" data-volver aria-label="Volver a la lista de conversaciones">' + icono('chevLeft') + '</button>' +
      '<div class="sms-chat-contact">' +
      '<span class="sms-contact-avatar" aria-hidden="true">' + icono('person') + '</span>' +
      '<div class="sms-chat-identity">' +
      '<strong id="sms-detail-title" data-focus tabindex="-1">' + escapar(caso.remitenteVisible) + '</strong>' +
      icono('chevRight') +
      '</div>' +
      '</div>' +
      '<span class="sms-head-spacer" aria-hidden="true"></span>' +
      '</header>' +
      '<div class="sms-thread" role="log" aria-label="Conversación de entrenamiento">' +
      '<div class="sms-date">' + escapar(caso.fecha || 'Hoy') + '</div>' +
      (caso.mensajes || []).map(burbujaSms).join('') +
      '</div>' +
      '<div class="sms-composer" aria-hidden="true">' +
      '<span class="sms-composer__plus">' + icono('plus') + '</span>' +
      '<div class="sms-composer__field"><span class="sms-caret"></span>Mensaje</div>' +
      '<span class="sms-composer__send">' + icono('arrowUp') + '</span>' +
      '</div>' +
      '<div class="sms-homebar" aria-hidden="true"></div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      marcaEntrenamiento('MENSAJE') +
      bloqueVeredicto(caso, '¿Este SMS es legítimo o phishing?') +
      '</div>';
  }

  function burbujaWhatsapp(mensaje, caso) {
    const saliente = mensaje.de === 'yo';
    const autor = mensaje.autor && caso.tipoContacto === 'group'
      ? '<span class="wa-bubble__autor">' + escapar(mensaje.autor) + '</span>'
      : '';
    return '<div class="wa-bubble wa-bubble--' + (saliente ? 'out' : 'in') + '">' +
      autor +
      '<p>' + textoMensaje(mensaje) + '</p>' +
      '<div class="wa-bubble__meta"><span>' + escapar(mensaje.hora) + '</span>' +
      (saliente ? '<span class="wa-bubble__ticks" aria-hidden="true">✓✓</span><span class="sr-only">Leído</span>' : '') +
      '</div>' +
      '</div>';
  }

  function renderWhatsappDetalle(caso, contenedor) {
    const enLinea = String(caso.estado || '').toLowerCase().indexOf('en línea') !== -1;
    contenedor.innerHTML = '<div class="wa-chat">' +
      '<header class="wa-chat-head">' +
      '<button class="wa-back" type="button" data-volver aria-label="Volver a la lista de chats">' + icono('back') + '</button>' +
      '<span class="wa-avatar ' + tonoAvatar(caso.remitenteVisible) + '" aria-hidden="true">' + escapar(iniciales(caso.remitenteVisible)) + '</span>' +
      '<div class="wa-chat-identity">' +
      '<strong id="wa-detail-title" data-focus tabindex="-1">' + escapar(caso.remitenteVisible) + '</strong>' +
      '<span class="' + (enLinea ? 'is-online' : '') + '">' + escapar(caso.estado || (caso.tipoContacto === 'unknown' ? 'número desconocido' : 'en línea')) + '</span>' +
      '</div>' +
      '<div class="wa-head-actions">' +
      '<button type="button" data-demo="Llamada desactivada en el simulador." aria-label="Llamada (demostración)">' + icono('phone') + '</button>' +
      '<button type="button" data-demo="Videollamada desactivada en el simulador." aria-label="Videollamada (demostración)">' + icono('video') + '</button>' +
      '<button type="button" data-demo="Buscar en el chat es decorativo en el simulador." aria-label="Buscar (demostración)">' + icono('search') + '</button>' +
      '<button type="button" data-demo="Más opciones es decorativo en el simulador." aria-label="Más opciones (demostración)">' + icono('moreV') + '</button>' +
      '</div>' +
      '</header>' +
      '<div class="wa-thread">' +
      '<div class="wa-date">' + escapar(caso.fecha || 'Hoy') + '</div>' +
      caso.mensajes.map(function (mensaje) { return burbujaWhatsapp(mensaje, caso); }).join('') +
      '</div>' +
      '<div class="wa-composer" aria-hidden="true">' +
      '<span class="wa-composer__btn">' + icono('smile') + '</span>' +
      '<span class="wa-composer__btn">' + icono('clip') + '</span>' +
      '<div class="wa-composer__field">Escribe un mensaje</div>' +
      '<span class="wa-composer__btn wa-composer__btn--send">' + icono('paperPlaneLine') + '</span>' +
      '</div>' +
      marcaEntrenamiento('MENSAJE') +
      bloqueVeredicto(caso, '¿Este chat es legítimo o phishing?') +
      '</div>';
  }

  function memeSVG() {
    return '<svg viewBox="0 0 120 100" role="img" aria-label="Gato dibujado para el meme">' +
      '<rect x="4" y="4" width="112" height="92" rx="14" fill="#fff7e6"/>' +
      '<path d="M34 44 28 20l22 13M86 44l6-24-22 13" fill="#f4a261" stroke="#3d2b1f" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="60" cy="58" rx="29" ry="24" fill="#f4a261" stroke="#3d2b1f" stroke-width="3"/>' +
      '<circle cx="50" cy="54" r="3" fill="#3d2b1f"/><circle cx="70" cy="54" r="3" fill="#3d2b1f"/>' +
      '<path d="M56 62h8l-4 4z" fill="#e76f51"/>' +
      '<path d="M60 66c-3 5-8 5-10 2M60 66c3 5 8 5 10 2" fill="none" stroke="#3d2b1f" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M38 60h-12M38 66h-12M82 60h12M82 66h12" stroke="#3d2b1f" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>';
  }

  function burbujaInstagram(mensaje) {
    const saliente = mensaje.de === 'yo';
    const meme = mensaje.meme
      ? '<div class="ig-meme"><div class="ig-meme__art">' + memeSVG() + '</div><p class="ig-meme__caption">' + escapar(mensaje.meme.caption) + '</p></div>'
      : '';
    return '<div class="ig-bubble ig-bubble--' + (saliente ? 'out' : 'in') + '">' +
      '<p>' + textoMensaje(mensaje) + '</p>' +
      meme +
      '<span class="sr-only">' + escapar(mensaje.hora || '') + '</span>' +
      '</div>';
  }

  function renderInstagramDetalle(caso, contenedor) {
    if (caso.tipo === 'notificacion') {
      const notificacion = caso.notificacion || {};
      contenedor.innerHTML = '<div class="ig-chat">' +
        '<header class="ig-chat-head">' +
        '<button class="ig-back" type="button" data-volver aria-label="Volver a la bandeja de mensajes">' + icono('back') + '</button>' +
        '<span class="ig-avatar avc-4" aria-hidden="true">IG</span>' +
        '<div class="ig-chat-identity"><strong id="ig-detail-title" data-focus tabindex="-1">Instagram</strong><span>Notificación del sistema</span></div>' +
        '<div class="ig-head-actions"><button type="button" data-demo="Más opciones es decorativo en el simulador." aria-label="Más opciones (demostración)">' + icono('igInfo') + '</button></div>' +
        '</header>' +
        '<div class="ig-thread">' +
        '<div class="ig-date">' + escapar(caso.fecha || '') + '</div>' +
        '<div class="ig-notif">' +
        '<span class="ig-notif__icon" aria-hidden="true">IG</span>' +
        '<h3>Nuevo seguidor</h3>' +
        '<p><strong>@' + escapar(notificacion.usuario || 'usuario') + '</strong> ' + escapar(notificacion.texto || 'empezó a seguirte') + '.</p>' +
        '<p>' + escapar(notificacion.hora || caso.fecha) + '</p>' +
        '</div>' +
        '</div>' +
        marcaEntrenamiento('MENSAJE') +
        bloqueVeredicto(caso, '¿Esta notificación es legítima o phishing?') +
        '</div>';
      return;
    }

    const solicitud = caso.solicitud
      ? '<div class="ig-request">' +
        '<span class="ig-request__icon ' + tonoAvatar(caso.remitenteVisible) + '" aria-hidden="true">' + escapar(iniciales(caso.nombreMostrar || caso.remitenteVisible)) + '</span>' +
        '<h3>Solicitud de mensaje</h3>' +
        '<p>@' + escapar(caso.remitenteVisible) + ' no te sigue. Acepta solo si confías en la cuenta y en lo que te pide.</p>' +
        '<div class="ig-request__actions">' +
        '<button class="ig-request__accept" type="button" data-demo="Aceptar está desactivado en el simulador; analiza el mensaje primero.">Aceptar</button>' +
        '<button class="ig-request__delete" type="button" data-demo="Eliminar está desactivado en el simulador; la solicitud queda visible para el análisis.">Eliminar</button>' +
        '</div>' +
        '</div>'
      : '';

    contenedor.innerHTML = '<div class="ig-chat">' +
      '<header class="ig-chat-head">' +
      '<button class="ig-back" type="button" data-volver aria-label="Volver a la bandeja de mensajes">' + icono('back') + '</button>' +
      '<span class="ig-avatar ' + tonoAvatar(caso.remitenteVisible) + '" aria-hidden="true">' + escapar(iniciales(caso.nombreMostrar || caso.remitenteVisible)) + '</span>' +
      '<div class="ig-chat-identity">' +
      '<strong id="ig-detail-title" data-focus tabindex="-1">' + escapar(caso.nombreMostrar || caso.remitenteVisible) + '</strong>' +
      '<span>@' + escapar(caso.remitenteVisible) + ' · ' + escapar(caso.estado) + '</span>' +
      '</div>' +
      '<div class="ig-head-actions"><button type="button" data-demo="La información del perfil es decorativa en el simulador." aria-label="Información de la conversación (demostración)">' + icono('igInfo') + '</button></div>' +
      '</header>' +
      '<div class="ig-thread">' +
      solicitud +
      caso.mensajes.map(burbujaInstagram).join('') +
      '</div>' +
      '<div class="ig-composer" aria-hidden="true">' +
      '<div class="ig-composer__field">Escribe un mensaje...</div>' +
      '<span class="ig-composer__btn">' + icono('smile') + '</span>' +
      '<span class="ig-composer__send">Enviar</span>' +
      '</div>' +
      marcaEntrenamiento('MENSAJE') +
      bloqueVeredicto(caso, '¿Este mensaje es legítimo o phishing?') +
      '</div>';
  }

  function ffDia(caso) {
    return String(caso.fecha || '').split(',')[0] || 'Hoy';
  }

  function burbujaFreefire(caso, mensaje) {
    const saliente = mensaje.de === 'yo';
    const autor = saliente ? 'Tú' : (mensaje.autor || caso.remitenteVisible);
    const inicial = saliente ? 'YO' : iniciales(caso.remitenteVisible);
    return '<div class="ff-bubble-row ' + (saliente ? 'ff-bubble-row--out' : '') + '">' +
      '<span class="ff-bubble-row__avatar ' + (saliente ? 'ff-bubble-row__avatar--yo' : '') + '" aria-hidden="true">' + escapar(inicial) + '</span>' +
      '<div class="ff-bubble-col">' +
      '<div class="ff-bubble-meta"><span>' + escapar(ffDia(caso) + ' ' + (mensaje.hora || '')) + '</span><strong>' + escapar(autor) + '</strong></div>' +
      '<div class="ff-bubble"><p>' + textoMensaje(mensaje) + '</p></div>' +
      '</div>' +
      '</div>';
  }

  function renderFreefireDetalle(caso, contenedor) {
    const mensajes = caso.mensajes || [];
    contenedor.innerHTML = '<div class="ff-chat-view">' +
      '<h2 class="sr-only" id="ff-detail-title" data-focus tabindex="-1">' + escapar(caso.titulo) + '</h2>' +
      '<div class="ff-thread" role="log" aria-label="Chat de entrenamiento">' +
      mensajes.map(function (mensaje) { return burbujaFreefire(caso, mensaje); }).join('') +
      '</div>' +
      '<div class="ff-composer" aria-hidden="true">' +
      '<div class="ff-composer__field">Escriba mensaje</div>' +
      '<span class="ff-composer__send">Enviar</span>' +
      '</div>' +
      marcaEntrenamiento('MENSAJE') +
      bloqueVeredicto(caso, '¿Confías en este mensaje?', { freefire: true }) +
      '</div>';
  }

  function beMovimientos(movimientos) {
    return (movimientos || []).map(function (movimiento) {
      const esIngreso = movimiento.tipo === 'in';
      return '<div class="be-mov">' +
        '<div class="be-mov__desc"><strong>' + escapar(movimiento.descripcion) + '</strong><span>' + escapar(movimiento.fecha) + '</span></div>' +
        '<span class="be-mov__monto ' + (esIngreso ? 'is-in' : '') + '">' + escapar(movimiento.monto) + '</span>' +
        '</div>';
    }).join('');
  }

  function beBrowser(url) {
    return '<div class="be-browser" role="group" aria-label="Barra de dirección del sitio simulado">' +
      '<span class="be-browser__nav" aria-hidden="true">' +
      '<span>' + icono('back') + '</span><span class="is-dim">' + icono('fwd') + '</span><span>' + icono('reload') + '</span>' +
      '</span>' +
      '<span class="be-browser__pill">' +
      '<span class="be-browser__lock" aria-hidden="true">' + icono('lock') + '</span>' +
      '<span class="be-browser__url">' + escapar(url) + '</span>' +
      '</span>' +
      '</div>';
  }

  function beLoginHTML(caso) {
    const login = caso.login || {};
    const url = login.url || 'https://www.bancoestado.cl/bancaenlinea';
    return beBrowser(url) +
      '<div class="be-login">' +
      '<div class="be-login__brand">' + beLogo() + '</div>' +
      '<div class="be-login__box">' +
      '<h2 class="be-login__title" id="be-detail-title" data-focus tabindex="-1">Banca en Línea</h2>' +
      '<div class="be-login__form">' +
      '<label for="be-rut-demo">RUT Usuario</label>' +
      '<input id="be-rut-demo" type="text" readonly autocomplete="off" aria-readonly="true">' +
      '<label for="be-clave-demo">Clave</label>' +
      '<input id="be-clave-demo" type="password" readonly autocomplete="off" aria-readonly="true">' +
      '<button class="be-login__submit" type="button" data-demo="Ingresar está desactivado: es una maqueta educativa y ningún dato se envía.">Ingresar</button>' +
      '<a class="be-login__help" href="#" data-demo="La recuperación de clave es decorativa en el simulador.">¿Problemas con tu Clave?</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<p class="be-login__warning">Formulario de demostración: los campos están bloqueados y ningún dato se envía. No escribas tu RUT ni tu clave reales.</p>';
  }

  function beAppHomeHTML(caso) {
    const app = caso.app || {};
    return '<div class="be-phone-wrap">' +
      '<div class="be-phone">' +
      '<div class="be-phone__screen">' +
      '<div class="be-app-scroll">' +
      '<div class="be-app-top">' +
      '<div class="be-app-status" aria-hidden="true"><span>09:41</span><span class="be-app-status__icons">' + icono('iosSignal') + icono('iosWifi') + icono('iosBattery') + '</span></div>' +
      '<div class="be-app-head">' +
      beLogo('be-logo--light') +
      '<div class="be-app-head__icons" aria-hidden="true"><span class="be-app-icon">' + icono('bell') + '<i class="be-dot"></i></span><span class="be-app-icon">' + icono('menu') + '</span></div>' +
      '</div>' +
      '</div>' +
      '<div class="be-app-content">' +
      '<div class="be-home-card">' +
      '<div class="be-home-card__head">' +
      '<span class="be-home-card__name">CuentaRUT N° ' + escapar(app.numero || '00012345678') + '</span>' +
      '<strong class="be-home-card__amount">' + escapar(app.saldo || '$123.456') + '</strong>' +
      '<span class="be-home-card__label">Saldo disponible</span>' +
      '</div>' +
      '<div class="be-home-card__mov"><span>Últimos movimientos</span>' + icono('chevDown') + '</div>' +
      '<div class="be-home-card__list">' + beMovimientos(app.movimientos) + '</div>' +
      '</div>' +
      '<div class="be-promo-card">' +
      '<h3>Paga con código QR</h3>' +
      '<p>Usando PagoRUT en los comercios que tienen Compraquí QR. Es seguro y más cómodo.</p>' +
      '<span class="be-promo-card__btn">Usar aquí</span>' +
      '</div>' +
      '<div class="be-dots" aria-hidden="true"><span class="is-active"></span><span></span><span></span></div>' +
      '</div>' +
      '</div>' +
      '<div class="be-app-nav" aria-hidden="true">' +
      '<span class="is-active">' + icono('beHome') + '<span>Inicio</span></span>' +
      '<span>' + icono('beProducts') + '<span>Productos</span></span>' +
      '<span>' + icono('beTransfer') + '<span>Transferir</span></span>' +
      '<span>' + icono('bePay') + '<span>Pagar</span></span>' +
      '<span>' + icono('bePagoRut') + '<span>PagoRUT</span></span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  function renderBancoestadoDetalle(caso, contenedor) {
    const esLogin = caso.tipo === 'login';
    contenedor.innerHTML = '<div class="be-detail ' + (esLogin ? 'be-detail--login' : 'be-detail--app') + '">' +
      '<button class="be-back" type="button" data-volver aria-label="Volver a la lista de avisos">' + icono('back') + '</button>' +
      (esLogin
        ? beLoginHTML(caso)
        : '<h2 class="sr-only" id="be-detail-title" data-focus tabindex="-1">' + escapar(caso.titulo) + '</h2>' + beAppHomeHTML(caso)) +
      '<span class="be-detail__spacer" aria-hidden="true"></span>' +
      marcaEntrenamiento('AVISO') +
      bloqueVeredicto(caso, '¿Esta pantalla es legítima o phishing?') +
      '</div>';
  }

  /* ---------- Apertura de casos ---------- */

  function abrirCaso(canal, id) {
    const caso = casoPorId(canal, id);
    if (!caso) return;

    state.abierto[canal] = id;
    state.leidos.add(id);
    cerrarSidebarGmail();
    renderLista(canal);
    renderDetalle(canal, id, { focus: true });

    if (window.matchMedia('(max-width: 900px)').matches) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function volverLista(canal) {
    const seccion = document.querySelector('.skin[data-canal="' + canal + '"]');
    if (seccion) seccion.setAttribute('data-vista', 'lista');
    cerrarSidebarGmail();

    const id = state.abierto[canal];
    if (!id) return;

    const fila = document.querySelector('.case-row[data-canal="' + canal + '"][data-caso="' + id + '"]');
    if (fila) fila.focus({ preventScroll: true });
  }

  /* ---------- Respuestas y feedback ---------- */

  function responder(canal, id, eleccion) {
    const caso = casoPorId(canal, id);
    if (!caso) return;
    if (state.respuestas[caso.id]) return;

    const correcto = (eleccion === 'phishing') === Boolean(caso.esPhishing);
    state.respuestas[caso.id] = {
      eleccion: eleccion === 'phishing' ? 'phishing' : 'legitimo',
      correcto: correcto,
      ts: Date.now()
    };

    guardarRespuestas();
    state.abierto[canal] = caso.id;
    renderLista(canal);
    renderDetalle(canal, caso.id, { focus: false });
    actualizarPuntaje();

    const tituloDetalle = document.getElementById(tituloId(canal));
    state.ultimoFoco = tituloDetalle || document.body;
    abrirFeedback(caso, correcto);
  }

  function abrirFeedback(caso, correcto) {
    const modal = document.getElementById('feedback-modal');
    const tarjeta = document.getElementById('feedback-card');
    if (!modal || !tarjeta) return;

    const era = caso.esPhishing ? 'phishing' : 'legítimo';
    const respuesta = respuestaDe(caso);
    const eleccionTexto = respuesta && respuesta.eleccion === 'phishing' ? 'phishing' : 'legítimo';
    const indice = indiceCaso(caso.canal, caso.id);
    const totalCanal = casosDe(caso.canal).length;
    const resueltos = totalResueltos();
    const aciertos = contarAciertos();

    tarjeta.classList.toggle('is-bad', !correcto);
    const icono = document.getElementById('feedback-icon');
    const kicker = document.getElementById('feedback-kicker');
    const titulo = document.getElementById('feedback-title');
    const subtitulo = document.getElementById('feedback-subtitle');
    const senal = document.getElementById('feedback-signal');
    const refuerzo = document.getElementById('feedback-refuerzo');
    const meta = document.getElementById('feedback-meta');
    const btnSiguiente = document.getElementById('btn-feedback-next');

    if (icono) icono.textContent = correcto ? '✅' : '🚨';
    if (kicker) kicker.textContent = 'Resultado · ' + nombreCanal(caso.canal);
    if (titulo) titulo.textContent = correcto ? '¡Acierto! Era ' + era + '.' : 'Era ' + era + '.';
    if (subtitulo) {
      subtitulo.textContent = 'Tu respuesta: ' + eleccionTexto + '. ' +
        (correcto
          ? 'Bien visto: identificaste la señal a tiempo.'
          : 'No pasa nada: esta es la señal que debías encontrar.');
    }
    if (senal) senal.textContent = caso.senal || '';
    if (refuerzo) refuerzo.textContent = caso.refuerzo || '';
    if (meta) {
      meta.innerHTML =
        '<span>Canal: ' + escapar(nombreCanal(caso.canal)) + '</span>' +
        '<span>Caso ' + indice + ' de ' + totalCanal + '</span>' +
        '<span>Aciertos: ' + aciertos + '/' + TOTAL + '</span>' +
        '<span>Resueltos: ' + resueltos + '/' + TOTAL + '</span>';
    }

    const anteriorFinal = $('.feedback-final', tarjeta);
    if (anteriorFinal) anteriorFinal.remove();

    if (resueltos >= TOTAL) {
      const final = document.createElement('p');
      final.className = 'feedback-final';
      final.textContent = '¡Completaste los ' + TOTAL + ' casos! Obtuviste ' + aciertos + ' aciertos. ' +
        (aciertos === TOTAL ? 'Ojo de halcón perfecto: no bajaste la guardia.' : 'Vuelve a revisar las señales y comparte lo aprendido en el taller.');
      if (meta) meta.insertAdjacentElement('afterend', final);
    }

    if (btnSiguiente) {
      btnSiguiente.textContent = resueltos >= TOTAL ? 'Cerrar' : 'Siguiente caso →';
    }

    state.feedbackCaso = { canal: caso.canal, id: caso.id };
    tarjeta.scrollTop = 0;
    abrirModal(modal, tarjeta, { dismissible: true });
  }

  function buscarSiguiente(canalActual, idActual) {
    const actuales = casosDe(canalActual);
    const posicion = actuales.findIndex(function (caso) {
      return caso.id === idActual;
    });

    for (let i = posicion + 1; i < actuales.length; i += 1) {
      if (!state.respuestas[actuales[i].id]) return { canal: canalActual, id: actuales[i].id };
    }

    const indiceCanal = CANALES.indexOf(canalActual);
    for (let salto = 1; salto < CANALES.length; salto += 1) {
      const canal = CANALES[(indiceCanal + salto) % CANALES.length];
      const casos = casosDe(canal);
      for (let i = 0; i < casos.length; i += 1) {
        if (!state.respuestas[casos[i].id]) return { canal: canal, id: casos[i].id };
      }
    }

    for (let i = 0; i < posicion; i += 1) {
      if (!state.respuestas[actuales[i].id]) return { canal: canalActual, id: actuales[i].id };
    }

    return null;
  }

  function irSiguienteCaso() {
    const resueltos = totalResueltos();

    if (resueltos >= TOTAL) {
      const modal = document.getElementById('feedback-modal');
      if (modal) cerrarModal(modal, { focusAfter: document.getElementById(tituloId(state.canal)) });
      mostrarToast('¡Completaste los ' + TOTAL + ' casos! Revisa tus aciertos en la barra superior.');
      return;
    }

    if (!state.feedbackCaso) return;
    const siguiente = buscarSiguiente(state.feedbackCaso.canal, state.feedbackCaso.id);
    if (!siguiente) {
      const modal = document.getElementById('feedback-modal');
      if (modal) cerrarModal(modal);
      return;
    }

    const modal = document.getElementById('feedback-modal');
    if (modal) cerrarModal(modal, { silent: true });
    activarCanal(siguiente.canal, { silent: true });
    abrirCaso(siguiente.canal, siguiente.id);
  }

  /* ---------- Modales ---------- */

  function setFondoInerte(activo) {
    ['#app-chrome', '#app'].forEach(function (selector) {
      const elemento = $(selector);
      if (!elemento) return;
      if (activo) elemento.setAttribute('inert', '');
      else elemento.removeAttribute('inert');
    });
  }

  function abrirModal(modal, focoInicial, opciones) {
    if (!modal) return;
    const ajustes = opciones || {};

    if (state.modalActivo && state.modalActivo !== modal) {
      state.modalActivo.hidden = true;
    }

    state.ultimoFoco = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    state.modalActivo = modal;
    state.modalDismissible = ajustes.dismissible !== false;

    modal.hidden = false;
    document.body.classList.add('modal-open');
    setFondoInerte(true);

    window.requestAnimationFrame(function () {
      const objetivo = focoInicial || modal.querySelector('.modal-card');
      if (objetivo) objetivo.focus({ preventScroll: true });
    });
  }

  function cerrarModal(modal, opciones) {
    if (!modal) return;
    const ajustes = opciones || {};
    modal.hidden = true;

    if (state.modalActivo === modal) {
      state.modalActivo = null;
    }

    const algunoAbierto = $$('.modal-layer').some(function (capa) {
      return !capa.hidden;
    });

    if (!algunoAbierto) {
      document.body.classList.remove('modal-open');
      setFondoInerte(false);
    }

    if (!ajustes.silent) {
      const objetivo = ajustes.focusAfter || state.ultimoFoco;
      if (objetivo && typeof objetivo.focus === 'function' && document.contains(objetivo)) {
        objetivo.focus({ preventScroll: true });
      }
    }
  }

  function cerrarModalPorId(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    if (id === 'feedback-modal') {
      cerrarModal(modal, { focusAfter: document.getElementById(tituloId(state.canal)) });
    } else if (id === 'reset-modal') {
      cerrarModal(modal, { focusAfter: document.getElementById('btn-reset') });
    } else {
      cerrarModal(modal);
    }
  }

  function atraparFoco(evento) {
    if (evento.key !== 'Tab' || !state.modalActivo) return;

    const modal = state.modalActivo;
    const enfocables = $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
      .filter(function (elemento) {
        return elemento.offsetParent !== null;
      });

    if (!enfocables.length) {
      evento.preventDefault();
      const tarjeta = modal.querySelector('.modal-card');
      if (tarjeta) tarjeta.focus();
      return;
    }

    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];

    if (evento.shiftKey && (document.activeElement === primero || !modal.contains(document.activeElement))) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && (document.activeElement === ultimo || !modal.contains(document.activeElement))) {
      evento.preventDefault();
      primero.focus();
    }
  }

  function abrirReset() {
    const modal = document.getElementById('reset-modal');
    const cancelar = document.getElementById('btn-reset-cancel');
    if (!modal) return;
    abrirModal(modal, cancelar, { dismissible: true });
  }

  function confirmarReset() {
    state.respuestas = {};
    state.leidos = new Set();
    CANALES.forEach(function (canal) {
      state.abierto[canal] = null;
      renderLista(canal);
      renderPlaceholder(canal);
    });
    borrarRespuestasGuardadas();
    actualizarPuntaje();
    cerrarSidebarGmail();

    $$('.skin').forEach(function (seccion) {
      seccion.setAttribute('data-vista', 'lista');
    });

    const modal = document.getElementById('reset-modal');
    if (modal) cerrarModal(modal, { silent: true });

    const tab = document.getElementById('tab-' + state.canal);
    if (tab) tab.focus({ preventScroll: true });
    mostrarToast('Simulador reiniciado. Los ' + TOTAL + ' casos están disponibles otra vez.');
  }

  /* ---------- Gmail: menú lateral ---------- */

  function abrirSidebarGmail() {
    const sidebar = document.getElementById('gmail-sidebar');
    const backdrop = document.getElementById('gmail-sidebar-backdrop');
    const boton = document.getElementById('gmail-menu');
    if (!sidebar || !backdrop || !boton) return;

    sidebar.classList.add('is-open');
    backdrop.hidden = false;
    boton.setAttribute('aria-expanded', 'true');
  }

  function cerrarSidebarGmail() {
    const sidebar = document.getElementById('gmail-sidebar');
    const backdrop = document.getElementById('gmail-sidebar-backdrop');
    const boton = document.getElementById('gmail-menu');
    if (!sidebar || !backdrop || !boton) return;

    sidebar.classList.remove('is-open');
    backdrop.hidden = true;
    boton.setAttribute('aria-expanded', 'false');
  }

  function alternarSidebarGmail() {
    const sidebar = document.getElementById('gmail-sidebar');
    if (!sidebar) return;
    if (sidebar.classList.contains('is-open')) cerrarSidebarGmail();
    else abrirSidebarGmail();
  }

  /* ---------- Toast ---------- */

  function mostrarToast(mensaje, duracion) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    const tiempo = typeof duracion === 'number' ? duracion : 3800;

    window.clearTimeout(state.toastTimer);
    toast.textContent = mensaje;
    toast.classList.add('is-visible');
    state.toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, tiempo);
  }

  /* ---------- Eventos ---------- */

  function iniciarEventos() {
    $$('.tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activarCanal(tab.getAttribute('data-canal'));
      });

      tab.addEventListener('keydown', function (evento) {
        if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].indexOf(evento.key) === -1) return;
        evento.preventDefault();

        const tabs = $$('.tab');
        const actual = tabs.indexOf(tab);
        let destino = actual;

        if (evento.key === 'ArrowRight') destino = (actual + 1) % tabs.length;
        if (evento.key === 'ArrowLeft') destino = (actual - 1 + tabs.length) % tabs.length;
        if (evento.key === 'Home') destino = 0;
        if (evento.key === 'End') destino = tabs.length - 1;

        const siguiente = tabs[destino];
        if (siguiente) {
          activarCanal(siguiente.getAttribute('data-canal'), { focusTab: true, silent: true });
        }
      });
    });

    const btnReset = document.getElementById('btn-reset');
    if (btnReset) btnReset.addEventListener('click', abrirReset);

    const btnWelcome = document.getElementById('btn-welcome-start');
    if (btnWelcome) {
      btnWelcome.addEventListener('click', function () {
        const modal = document.getElementById('welcome-modal');
        if (modal) cerrarModal(modal, { silent: true });
        const tab = document.getElementById('tab-gmail');
        if (tab) tab.focus({ preventScroll: true });
        mostrarToast('Elige un canal, abre un caso y decide si es legítimo o phishing.');
      });
    }

    const btnFeedbackNext = document.getElementById('btn-feedback-next');
    if (btnFeedbackNext) btnFeedbackNext.addEventListener('click', irSiguienteCaso);

    const btnResetCancel = document.getElementById('btn-reset-cancel');
    if (btnResetCancel) {
      btnResetCancel.addEventListener('click', function () {
        cerrarModalPorId('reset-modal');
      });
    }

    const btnResetConfirm = document.getElementById('btn-reset-confirm');
    if (btnResetConfirm) btnResetConfirm.addEventListener('click', confirmarReset);

    const menu = document.getElementById('gmail-menu');
    if (menu) menu.addEventListener('click', alternarSidebarGmail);

    const backdrop = document.getElementById('gmail-sidebar-backdrop');
    if (backdrop) backdrop.addEventListener('click', cerrarSidebarGmail);

    document.addEventListener('click', function (evento) {
      const objetivo = evento.target;
      if (!(objetivo instanceof Element)) return;

      const demo = objetivo.closest('[data-demo]');
      if (demo) {
        evento.preventDefault();
        mostrarToast(demo.getAttribute('data-demo') || 'Elemento de demostración.');
        return;
      }

      const cerrar = objetivo.closest('[data-cerrar-modal]');
      if (cerrar) {
        evento.preventDefault();
        cerrarModalPorId(cerrar.getAttribute('data-cerrar-modal'));
        return;
      }

      const enlace = objetivo.closest('a');
      if (enlace) {
        if (enlace.classList.contains('skip-link')) return;
        evento.preventDefault();
        const url = enlace.getAttribute('data-url');
        if (url) mostrarToast('Enlace inerte. La URL real es: ' + url);
        else mostrarToast('Enlace inerte: este simulador no navega a ningún sitio.');
        return;
      }

      const botonRespuesta = objetivo.closest('[data-responder]');
      if (botonRespuesta) {
        evento.preventDefault();
        responder(
          botonRespuesta.getAttribute('data-canal'),
          botonRespuesta.getAttribute('data-caso'),
          botonRespuesta.getAttribute('data-responder')
        );
        return;
      }

      const fila = objetivo.closest('.case-row[data-caso]');
      if (fila) {
        evento.preventDefault();
        abrirCaso(fila.getAttribute('data-canal'), fila.getAttribute('data-caso'));
        return;
      }

      const volver = objetivo.closest('[data-volver]');
      if (volver) {
        evento.preventDefault();
        volverLista(state.canal);
        return;
      }

      const explicar = objetivo.closest('[data-explicar]');
      if (explicar) {
        evento.preventDefault();
        const canal = explicar.getAttribute('data-canal');
        const caso = casoPorId(canal, explicar.getAttribute('data-explicar'));
        const respuesta = caso ? respuestaDe(caso) : null;
        if (caso && respuesta) {
          state.ultimoFoco = document.getElementById(tituloId(canal)) || document.body;
          abrirFeedback(caso, respuesta.correcto);
        }
      }
    });

    document.addEventListener('submit', function (evento) {
      evento.preventDefault();
      mostrarToast('Formulario de demostración: no se envía ningún dato.');
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Tab') {
        atraparFoco(evento);
        return;
      }

      if (evento.key !== 'Escape') return;

      if (state.modalActivo) {
        if (state.modalDismissible) {
          const id = state.modalActivo.id;
          cerrarModalPorId(id);
        } else {
          mostrarToast('Acepta para comenzar el taller.');
        }
        return;
      }

      const sidebar = document.getElementById('gmail-sidebar');
      if (sidebar && sidebar.classList.contains('is-open')) {
        cerrarSidebarGmail();
      }
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 901px)').matches) cerrarSidebarGmail();
      medirChrome();
    });
  }

  /* ---------- Validación de datos ---------- */

  function validarDatos() {
    const ids = new Set();
    let total = 0;

    CANALES.forEach(function (canal) {
      const casos = casosDe(canal);
      if (!Array.isArray(DATA[canal]) || !casos.length) {
        console.warn('Ojo de Halcón Chile: no hay casos cargados para ' + canal + '.');
      }
      casos.forEach(function (caso) {
        total += 1;
        if (!caso.id) console.warn('Ojo de Halcón Chile: caso sin id en ' + canal + '.');
        if (ids.has(caso.id)) console.warn('Ojo de Halcón Chile: id duplicado ' + caso.id + '.');
        ids.add(caso.id);
        if (caso.canal !== canal) console.warn('Ojo de Halcón Chile: canal inconsistente en ' + caso.id + '.');
      });
    });

    if (total !== TOTAL) {
      console.warn('Ojo de Halcón Chile: se esperaban ' + TOTAL + ' casos y se cargaron ' + total + '.');
    } else {
      console.info('Ojo de Halcón Chile listo: ' + total + ' casos, ' + CANALES.length + ' canales, sin conexión a red.');
    }
  }

  /* ---------- Inicio ---------- */

  function iniciar() {
    validarDatos();
    limpiarRespuestasInvalidas();
    actualizarPuntaje();
    inyectarIconos(document);

    CANALES.forEach(function (canal) {
      renderLista(canal);
      renderPlaceholder(canal);
    });

    activarCanal('gmail', { silent: true });
    iniciarEventos();
    iniciarMedicionChrome();

    const welcome = document.getElementById('welcome-modal');
    const btnWelcome = document.getElementById('btn-welcome-start');
    if (welcome) {
      window.requestAnimationFrame(function () {
        abrirModal(welcome, btnWelcome, { dismissible: false });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
