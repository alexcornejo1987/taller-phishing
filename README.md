# 🦅 Ojo de Halcón Chile

Simulador educativo de phishing para talleres de 10 a 17 años y adultos. Es una aplicación **100 % HTML + CSS + JavaScript**, sin frameworks, sin servidor, sin dependencias externas y sin conexión a internet.

**Sitio en línea:** <https://alexcornejo1987.github.io/taller-phishing/> (GitHub Pages).

## Cómo abrirlo

1. Entra a la carpeta `simulador-phishing/`.
2. Haz doble clic en `index.html`.
3. Acepta la pantalla de bienvenida y elige uno de los seis canales.

No necesitas instalar nada ni levantar un servidor. Todos los estilos, scripts y gráficos son locales; los SVG están incrustados en el HTML, el CSS y el JavaScript.

## Contenido

| Canal | Casos | Detalles |
|---|---:|---|
| 📧 Correo (Gmail) | 10 | Phishing y legítimos de BancoEstado, Chilexpress, Free Fire, Instagram y Falabella |
| 📩 SMS | 6 | Conversaciones estilo iPhone (Mensajes): BancoEstado, Chilexpress, Gobierno de Chile, robo de código de WhatsApp y casos legítimos |
| 💬 WhatsApp | 5 | App de escritorio (tema claro): trabajo falso, suplantación familiar, enlace de YouTube, sorteo falso y grupo de curso |
| 📸 Instagram | 5 | Bandeja web (tema claro): verificación azul, falso soporte, meme, seguidores gratis y notificación de nuevo seguidor |
| 🎮 Free Fire | 4 | Ventana **Chat** dentro del juego: diamantes falsos, falso admin, actualización oficial y generador de códigos |
| 🏦 BancoEstado | 4 | Banca en Línea falsa y oficial, más el inicio de la app oficial con CuentaRUT |

**Total: 34 casos.**

Cada caso incluye una señal exacta (`senal`), una frase de refuerzo (`refuerzo`) y una marca interna de entrenamiento. El motor muestra la señal en un modal después de responder, marca el caso como resuelto y actualiza el contador global.

## Rediseño con las capturas de referencia

Las pieles se rehicieron tomando como referencia visual los pantallazos de las apps reales que el taller utiliza:

| Canal | Captura de referencia | Cómo se recreó |
|---|---|---|
| 📩 SMS | Conversación de iPhone: isla dinámica, barra de estado, avatar naranja, burbujas grises y azules, campo «Mensaje» | Maqueta de iPhone en CSS/SVG, con la conversación completa dentro de la pantalla |
| 💬 WhatsApp | Ventana de WhatsApp de escritorio en tema claro | Barra de título, riel de secciones, lista «Chats» con búsqueda y archivados, fondo de doodles y burbujas verdes |
| 📸 Instagram | Pestaña del navegador en `instagram.com/direct/inbox/` en tema claro | Barra de navegador simbólica, riel de iconos, notas, «Mensajes / Solicitudes» y estado vacío «Tus mensajes» |
| 🎮 Free Fire | Ventana «Chat» superpuesta al lobby del juego | Cabecera blanca con «Chat» y botón naranja, columna oscura «Clan / Escuadra» con contactos, burbujas doradas y barra «Escriba mensaje / Enviar» |
| 🏦 BancoEstado | Inicio de la app con CuentaRUT y pantalla «Banca en Línea» (RUT Usuario + Clave) | Dos vistas: app oficial en un teléfono (tarjeta CuentaRUT, movimientos, código QR, navegación inferior) y página de acceso con barra de dirección |
| 📧 Correo (Gmail) | Bandeja de Gmail web en tema claro | Barra superior con búsqueda, «Redactar», carpetas, pestañas Principal/Promociones/Social/Notificaciones y filas de correo |

Los pantallazos originales **no se copiaron dentro del proyecto**: contienen nombres, fotos y datos de personas que no deben distribuirse. Las pieles se dibujaron desde cero con HTML, CSS y SVG propios, y todo el contenido de los casos (remitentes, números, cuentas, saldos, mensajes y enlaces) es ficticio. Las capturas se usaron solo como guía visual.

## Capturas del simulador

La carpeta `capturas/` contiene renders propios del simulador (no son capturas de las apps reales) para que puedas revisar o mostrar el resultado sin abrir el navegador:

- `01-correo-gmail.png` — bandeja de Gmail.
- `02-sms-iphone.png` — conversación SMS en la maqueta de iPhone.
- `03-whatsapp-escritorio.png` — chat de WhatsApp de escritorio.
- `04-instagram-bandeja.png` — bandeja de mensajes de Instagram.
- `05-instagram-chat.png` — conversación de Instagram.
- `06-freefire-chat.png` — ventana «Chat» de Free Fire.
- `07-bancoestado-app.png` — inicio de la app BancoEstado.
- `08-bancoestado-banca-en-linea.png` — pantalla «Banca en Línea».
- `09-sms-movil.png` — vista móvil del SMS.

## Estructura

```text
simulador-phishing/
├── index.html
├── README.md
├── capturas/
│   └── (renders del simulador en PNG)
├── css/
│   ├── base.css
│   ├── gmail.css
│   ├── sms.css
│   ├── whatsapp.css
│   ├── instagram.css
│   ├── freefire.css
│   └── bancoestado.css
├── js/
│   ├── app.js
│   └── data/
│       ├── casos-gmail.js
│       ├── casos-sms.js
│       ├── casos-whatsapp.js
│       ├── casos-instagram.js
│       ├── casos-freefire.js
│       └── casos-bancoestado.js
└── assets/
    └── README.md
```

## Decisiones y correcciones a la especificación original

La instrucción era sólida, pero tenía algunos puntos que necesitaban una decisión explícita para que el taller funcionara:

1. **Contador `Aciertos: X/Y` sin total definido.** La suma de los seis canales es **34**, así que `Y = 34`. El contador muestra aciertos globales y cada canal muestra su propio avance.
2. **Google Fonts opcional frente a “abrir con doble clic”.** Se eliminó toda fuente externa para que el archivo funcione sin red. Se usan pilas locales: `'Google Sans', Roboto, Arial, sans-serif` y una pila de sistema para la interfaz.
3. **Iconos e interfaz propios.** Todos los iconos y logotipos estilizados son SVG incrustados en `app.js` (`ICONOS`, `ICONOS_COMPLETOS`). No hay peticiones de red ni imágenes de terceros.
4. **Faltaba el campo de refuerzo.** La estructura original solo definía `senal`; se agregó `refuerzo` a los 34 casos para cumplir la frase breve de retroalimentación.
5. **Caso 5 de Instagram no es un DM.** Es una notificación de nuevo seguidor. Se agregó el tipo `notificacion` para renderizarlo como tarjeta del sistema sin romper el modelo de conversación.
6. **Free Fire ahora es un chat.** Los cuatro casos se presentan como conversaciones dentro de la ventana «Chat» (antes había evento, chat, actualización y generador). La actualización oficial sigue siendo un mensaje legítimo y el generador pasó a ser una conversación con enlace.
7. **BancoEstado con dos pantallas de referencia.** El canal usa la página «Banca en Línea» (RUT Usuario y Clave) y el inicio de la app (CuentaRUT con saldo y movimientos). Dos casos son phishing por el dominio falso y dos son legítimos (app oficial abierta por el usuario y Banca en Línea en el dominio oficial).
8. **Números telefónicos.** Todos los números desconocidos usan el rango ficticio `+56 9 5555 0xxx` para evitar cualquier coincidencia con personas reales. Los usuarios, cuentas, saldos y enlaces también son inventados.
9. **Enlaces inertes con aprendizaje.** Todos los `href` son `#`; al hacer clic se muestra la URL real del enlace en un aviso, sin navegar. Las URLs se extraen del texto y quedan resaltadas con el color de enlace de cada app.
10. **Formularios falsos sin captura de datos.** Los campos de BancoEstado (RUT y Clave del caso de phishing) son `readonly`, no tienen envío y el botón «Ingresar» solo muestra un aviso. El aviso de formulario de demostración aparece bajo la página.
11. **Móvil.** Los paneles de lista y detalle se alternan, con botón «Volver» en el detalle de cada canal. Se probó en 390 × 844 sin desbordamiento horizontal.
12. **Accesibilidad.** Modales con `role="dialog"`, foco atrapado, `inert` en el fondo, cierre con Escape, pestañas con navegación por flechas, `aria-label` en casos y botones, y foco visible.
13. **Pie legal por piel.** Cada sección incluye “Material educativo. Marcas usadas solo con fines pedagógicos.” y el aviso de que nada se envía a un servidor.
14. **Persistencia.** El avance se guarda en `localStorage` (`ojo-halcon-chile:v1`). Si el navegador bloquea el almacenamiento, el simulador sigue funcionando sin persistencia. El botón Reiniciar borra el avance y los casos resueltos.
15. **Marca de entrenamiento.** Además del marco perimetral y la bienvenida, cada detalle inyecta una marca interna (“CORREO/MENSAJE/AVISO DE ENTRENAMIENTO — NO ES REAL”).
16. **Sin capturas de pantalla incrustadas.** Las pieles son recreaciones propias (HTML/CSS/SVG); no se insertan imágenes de aplicaciones reales.
17. **Bienvenida con CTA siempre visible.** El modal tiene scroll interno y el bloque “Aceptar y comenzar” queda fijo al pie, para que el botón no desaparezca en pantallas bajas.
18. **Pantallas que no son interactivas.** Barras de estado, islas dinámicas, botones decorativos, rieles, notas y cabeceras de navegador son maquetas visuales; al pulsarlos muestran un aviso de demostración. Las decisiones siempre se toman con los botones de veredicto del taller.

## Pruebas realizadas

- Apertura mediante `file://` en Edge/Chromium headless, sin servidor.
- Escritorio **1366 × 900**, intermedio **1024 × 768** y móvil **390 × 844**.
- Renderizado y respuesta de los **34/34** casos con el flujo completo: abrir caso → veredicto → modal con señal → siguiente caso. Sin errores de JavaScript.
- Sin desbordamiento horizontal en los tres tamaños (`scrollWidth = clientWidth`).
- Verificación visual de cada piel contra su captura de referencia (lista y detalle).
- Persistencia: el avance y las respuestas sobreviven a una recarga.
- Reinicio: puntaje 0, casos disponibles y `localStorage` limpio.
- Menú lateral de Gmail en móvil, botón Volver en cada canal y foco en el título del detalle.

## Notas pedagógicas

- El simulador no es una app real y no debe usarse para captar datos.
- Los casos están pensados para conversar en grupo: qué mirar, qué no compartir y cómo verificar por un canal oficial.
- La regla transversal es: **no entregar claves, códigos ni datos de tarjeta por un enlace, chat o correo; entrar siempre a la app o web oficial escribiendo la dirección a mano.**
- En BancoEstado la pista principal es la barra de dirección: `bancoestado.cl` frente a dominios parecidos como `bancoestado-bono.top` o `bancoestado-seguro.top`.

## Créditos

Material educativo. Las marcas mencionadas se usan solo con fines pedagógicos. No hay afiliación con BancoEstado, Gmail, Google, WhatsApp, Instagram, Free Fire, Chilexpress o Falabella.
