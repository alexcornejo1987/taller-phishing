/* ============================================================
   Casos de BANCOESTADO — 4 casos ficticios
   Dos pantallas de referencia: la app (inicio con CuentaRUT) y
   la Banca en Línea (RUT Usuario + Clave). Cuenta, saldo,
   movimientos y direcciones son inventados. Sin datos reales.
   ============================================================ */

window.CASOS_BANCOESTADO = [
  {
    id: 'be-01',
    canal: 'bancoestado',
    tipo: 'login',
    titulo: 'Bono pendiente: inicie sesión',
    remitenteVisible: 'BancoEstado',
    fecha: 'Hoy, 08:55',
    horaCorta: '08:55',
    fragmento: 'Un aviso por un bono de $90.000 te lleva a una Banca en Línea. ¿El sitio es el oficial?',
    noLeido: true,
    login: {
      url: 'https://bancoestado-bono.top/validar',
      dominio: 'bancoestado-bono.top'
    },
    esPhishing: true,
    senal: 'La dirección bancoestado-bono.top no es bancoestado.cl. El sitio imita la Banca en Línea y pide tu RUT y tu Clave, y además te apura con un supuesto bono que expira: dos señales de phishing.',
    refuerzo: 'Un banco no te pide la clave por un enlace. Escribe bancoestado.cl a mano.'
  },
  {
    id: 'be-02',
    canal: 'bancoestado',
    tipo: 'login',
    titulo: 'Cuenta bloqueada: inicie sesión',
    remitenteVisible: 'BancoEstado',
    fecha: 'Hoy, 09:40',
    horaCorta: '09:40',
    fragmento: 'Un mensaje dice que tu cuenta será bloqueada en 24 horas y te lleva a una Banca en Línea. Fíjate en la dirección.',
    noLeido: true,
    login: {
      url: 'https://bancoestado-seguro.top/login',
      dominio: 'bancoestado-seguro.top'
    },
    esPhishing: true,
    senal: 'La dirección bancoestado-seguro.top no es del banco: usa palabras parecidas para confundir. El formulario pide RUT y Clave desde un enlace y te apura con la amenaza de bloqueo.',
    refuerzo: 'Que la página diga BancoEstado no basta: revisa el dominio antes de escribir tu clave.'
  },
  {
    id: 'be-03',
    canal: 'bancoestado',
    tipo: 'app',
    titulo: 'Tu inicio en la app BancoEstado',
    remitenteVisible: 'BancoEstado',
    fecha: 'Hoy, 13:32',
    horaCorta: '13:32',
    fragmento: 'Abriste la app oficial y ves tu CuentaRUT: saldo y últimos movimientos. No te piden datos.',
    noLeido: false,
    app: {
      numero: '00012345678',
      saldo: '$123.456',
      titular: 'Tu nombre',
      movimientos: [
        { fecha: 'Hoy', descripcion: 'Compra SUPERMERCADO', monto: '-$12.500', tipo: 'out' },
        { fecha: 'Ayer', descripcion: 'Transferencia recibida', monto: '+$45.000', tipo: 'in' },
        { fecha: 'Ayer', descripcion: 'Pago de servicios', monto: '-$18.240', tipo: 'out' }
      ]
    },
    esPhishing: false,
    senal: 'Es la pantalla de inicio de la app oficial, abierta por ti. Muestra tu saldo y tus movimientos: no pide claves ni datos, no incluye enlaces y no te apura.',
    refuerzo: 'La app oficial te muestra tu saldo; nunca te pide la clave por un mensaje.'
  },
  {
    id: 'be-04',
    canal: 'bancoestado',
    tipo: 'login',
    titulo: 'Banca en Línea desde el sitio oficial',
    remitenteVisible: 'BancoEstado',
    fecha: 'Hoy, 14:05',
    horaCorta: '14:05',
    fragmento: 'Llegaste a la Banca en Línea escribiendo tú mismo la dirección oficial. El formulario es el del banco.',
    noLeido: false,
    login: {
      url: 'https://www.bancoestado.cl/bancaenlinea',
      dominio: 'www.bancoestado.cl'
    },
    esPhishing: false,
    senal: 'El dominio www.bancoestado.cl es el oficial y llegaste escribiéndolo tú, no desde un enlace. Aun así, revisa siempre la dirección antes de escribir tu RUT y tu Clave.',
    refuerzo: 'Antes de escribir tu clave, mira la dirección: debe ser exactamente bancoestado.cl.'
  }
];
