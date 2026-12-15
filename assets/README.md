# Assets

Este simulador no usa imágenes binarias ni capturas de pantalla de aplicaciones reales dentro de sus pieles.

Todos los recursos gráficos son **SVG inline, datos `data:` o CSS**:

- El ojo de halcón del encabezado, la bienvenida y el favicon.
- Los iconos SVG propios definidos en `js/app.js` (`ICONOS` e `ICONOS_COMPLETOS`): navegación, logos estilizados de las apps, estados de iOS, iconos de Gmail, etc.
- Las marcas de BancoEstado, Gmail, WhatsApp e Instagram, dibujadas de forma estilizada con SVG propio.
- Los avatares generados con iniciales y degradados (`.avc-0` a `.avc-7`).
- El meme del gato del caso `ig-03`.
- El fondo de doodles del chat de WhatsApp, como SVG en `data:` dentro de `css/whatsapp.css`.
- La escena oscura de fondo de Free Fire, como SVG en `data:` dentro de `css/freefire.css`.
- La maqueta de iPhone, las barras de estado, la barra de navegador simulada y los marcos de teléfono, hechos con CSS.

La carpeta `../capturas/` contiene renders PNG **del propio simulador** para documentación; no son capturas de las apps reales.

Esto garantiza que el proyecto funcione sin conexión, que no haya dependencias externas y que no se reproduzcan datos ni imágenes de personas.
