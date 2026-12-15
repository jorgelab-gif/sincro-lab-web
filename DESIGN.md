# Sincro Lab · Sistema de diseño (versión experimental)

Versión experimental de la web comercial de Sincro Lab. Mantiene la arquitectura de encabezados y el SEO del documento de referencia, pero rompe con el aspecto habitual de las webs de software: tipografía editorial gigante, bloques de color, dibujos a mano y capítulos con identidad propia.

La idea de marca en una frase: **un cuaderno de anfitrión bien llevado**. Todo parece dibujado con rotulador sobre papel, pero la estructura es ordenada.

## 1. Paleta

Neutros (la hoja y la tinta):

| Nombre | Hex | Uso |
|---|---|---|
| Tinta | `#15110E` | Texto, trazos, sombras duras, bloques oscuros |
| Papel | `#F5EEDF` | Fondo base, texto sobre fondos oscuros |
| Papel 2 | `#EBE0CB` | Variación de fondo para separar secciones claras |

Colores de capítulo (cada página tiene uno dominante):

| Capítulo | Nombre | Hex | Texto sobre él | Acento |
|---|---|---|---|---|
| 01 Inicio | Tomate | `#F0583A` | Tinta (5,5:1) | Tinta |
| 02 Cómo funciona | Cobalto | `#1E3BCB` | Papel (7,2:1) | Lima |
| 03 Funciones | Lima | `#C9F23D` | Tinta (14,5:1) | Tomate oscuro |
| 04 Integraciones | Ciruela | `#25103F` | Papel (14,8:1) | Rosa |
| 05 Precios | Mostaza | `#F7C23B` | Tinta (11,4:1) | Cobalto |
| 06 Comparativa | Rosa chicle | `#FFA6C9` | Tinta (10,3:1) | Cobalto |
| 07 Quiénes somos | Cielo | `#8ED1FC` | Tinta | Cobalto |
| 08 Blog | Bosque | `#0E4B38` | Papel (8,7:1) | Lima |
| Contacto, Gracias | Tomate, Lima | | Tinta | Tinta, Tomate oscuro |

Apoyos: Tomate oscuro `#A8230F` (texto de acento sobre papel, 6,2:1), y dos colores de canal que **no son** los de ninguna marca: coral `#FF6B57` (canal A) y azul `#3A6BFF` (canal B), solo en dibujos.

Regla de contraste: texto normal 4,5:1 como mínimo. Los pares están calculados y anotados arriba. Se ha descartado papel sobre tomate (2,9:1) para texto.

## 2. Tipografía

| Rol | Familia | Alternativas del sistema |
|---|---|---|
| Titulares | Fraunces (700–900, optical size alto) | Iowan Old Style, Palatino, Georgia, serif |
| Texto | Inter (400–700) | system-ui, Segoe UI, Roboto, Arial |
| Notas a mano | Caveat (700) | Segoe Print, Bradley Hand, cursive |
| Etiquetas y datos | Space Mono (400–700) | ui-monospace, Menlo, Consolas |

Fuentes alojadas en `fonts/` (WOFF2, sin Google Fonts) con `display=swap`, para no usar recursos de terceros. Si no cargan, entran las alternativas y la web sigue legible.

Escala fluida (variables en `css/tokens.css`):

| Token | Valor | Uso |
|---|---|---|
| `--t-xs` | 0,8125 rem | Etiquetas mono |
| `--t-s` | 0,9375 rem | Texto secundario, tablas |
| `--t-m` | 1,0625 rem | Texto base |
| `--t-l` | 1,2 → 1,5 rem | Entradillas, preguntas |
| `--t-xl` | 1,35 → 2,3 rem | H3 |
| `--t-2xl` | 1,7 → 4,4 rem | H2 |
| `--t-3xl` | 1,85 → 5,6 rem | H1 |
| `--t-mega` | 9 → 26 rem | Número de capítulo, solo decorativo |

Los titulares se componen apretados y con `text-wrap: balance`. Nunca se cortan palabras: `hyphens: manual`, sin `word-break` ni `overflow-wrap: anywhere`, y los tamaños con `clamp()` están pensados para caber entre 320 y 400 px.

## 3. Retícula

- Doce columnas, contenedor de 80 rem y márgenes laterales fluidos (1 → 3 rem).
- Asimétrica por defecto: casi nunca 6/6. Se usan 7/5, 5/7, 8/4 y huecos de columna (`.s-7`, `.s-8`).
- Las tarjetas se escalonan en vertical (la segunda baja 3–4 rem, la tercera 6–7) y se giran entre −1,5° y 2,5°.
- En móvil todo pasa a una columna y se conservan los giros pequeños y las sombras duras.

## 4. Bloques de color y contraste de secciones

Cada sección es un bloque (`.block--*`) que redefine fondo, texto y acento. Las páginas alternan **claro y oscuro** en cada corte: papel → tinta → color de capítulo → papel 2. Los bloques de color de capítulo ocupan el héroe y el cierre.

## 5. Movimiento

Principios:

1. El movimiento explica algo: algo entra, se sella o se dibuja. Nunca es solo adorno.
2. Breve y con una sola dirección. Revelados de 0,7 s, sellos de 0,35 s con rebote.
3. Ligado al scroll donde se puede, sin romper donde no.

Qué hay:

- **Barra de progreso** arriba, con `animation-timeline: scroll()` y alternativa con JS (variable `--p`).
- **Número de capítulo** que sube y se inclina al bajar (scroll-timeline; alternativa con `--sy`).
- **Titulares con `.scrub`**: entran deslizándose con `view()` (CSS puro; sin soporte quedan quietos y visibles).
- **Revelado** con IntersectionObserver (`[data-reveal]`).
- **Sellos** que caen con rebote, **etiquetas** de precio que se balancean y una **marquesina** en la portada.

Accesibilidad: con `prefers-reduced-motion: reduce` se anulan animaciones y transiciones, todo queda visible y la marquesina se reduce a una línea estática. Sin JavaScript, el contenido se ve completo (los estados ocultos solo existen bajo la clase `.js`).

## 6. Reglas de ilustración

Todo son SVG en línea, sin imágenes de trama.

- Trazo de 3,5 px en tinta, extremos redondeados, esquinas que no cierran y se pasan un poco.
- Las líneas se generan con un pequeño temblor (script de generación con semilla fija) y se les aplica un filtro SVG de desplazamiento (`#rough`) para que la mano se note.
- Sin degradados ni sombras difusas. Relleno plano con la paleta, y sombra dura desplazada (6–12 px) en tarjetas.
- Texto dentro de los dibujos en Caveat (notas) y Space Mono (datos).
- Cada ilustración de héroe es un marcador de posición etiquetado ("Placeholder · captura real pendiente") con el texto alternativo de la arquitectura de encabezados. Cuando haya capturas reales, se sustituye el SVG.
- No se usan logotipos de Airbnb, Booking u otros canales: son etiquetas con su nombre en texto. Los logotipos solo con permiso de marca.

Recursos reutilizables: subrayado de rotulador (`.marker`), círculo a mano (`.circled`), sello (`.stamp`), cinta adhesiva (`.tape`), borde rasgado (`.tear-top`).

## 7. Qué distingue cada capítulo

| Cap. | Página | Color | Motivo | Cómo se nota |
|---|---|---|---|---|
| 01 | Inicio | Tomate | **El calendario en el centro** | Calendario dibujado a mano girado sobre el titular, marquesina, círculos de rotulador |
| 02 | Cómo funciona | Cobalto | **El camino** | Cuatro pasos en zigzag unidos por una línea de puntos que serpentea; número gigante en cada paso |
| 03 | Funciones | Lima | **Sellos y notas pegadas** | Panel de notas adhesivas giradas, con cinta y sellos que "caen" (BLOQUEADO, SIN DOBLE RESERVA) |
| 04 | Integraciones | Ciruela | **Cables y nodos** | Página casi toda oscura; canales como cables con nodo; nota técnica con aspecto de terminal |
| 05 | Precios | Mostaza | **Etiquetas colgadas** | Etiquetas de precio que cuelgan de un hilo y se balancean; tramos por número de alojamientos |
| 06 | Comparativa | Rosa | **Dos columnas y un rasgón** | Pantalla partida claro/oscuro con un "vs" en el corte; tabla con sombra rosa y ✓ ✗ ~ |
| 07 | Quiénes somos | Cielo | **Dos personas** | Dibujo de dos figuras, fichas con cinta y marcadores de foto |
| 08 | Blog | Bosque | **El cuaderno** | Papel rayado con margen rojo, fichas de artículo con etiqueta "En preparación", pestañas de carpeta |

Lo que une los capítulos: la misma tinta, la misma tipografía, las mismas sombras duras, el mismo número de capítulo en el héroe y la misma barra de progreso que toma el color del capítulo.

## 8. Estructura de archivos

- `css/tokens.css`: variables. `base.css`, `layout.css`, `blocks.css`: fundamentos.
- Un archivo por componente: `header`, `footer`, `buttons`, `hero`, `chapter`, `illustration`, `stamp`, `cards`, `chips`, `form`, `accordion`, `table`, `motion`.
- Un archivo por página: `page-inicio.css`, `page-como-funciona.css`, etc.
- `js/main.js`: menú, acordeones, revelado y alternativa de scroll. Sin dependencias.
