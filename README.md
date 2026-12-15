# Sincro Lab · web comercial (experimental)

Sitio estático: HTML, CSS modular y un único archivo de JavaScript. Sin frameworks ni paso de compilación. Funciona con cualquier servidor estático (en Render se publica como sitio estático desde la rama main).

## Cómo verlo en local

Desde esta carpeta:

~~~
python3 -m http.server 8000
~~~

y abre http://localhost:8000/.

## Páginas

- Menú (8 capítulos): Inicio, Cómo funciona, Funciones, Integraciones, Precios, Comparativa, Quiénes somos, Blog.
- Fuera del menú: Contacto (`/contacto/`, formulario real), Gracias (`/gracias/`, tras enviar el formulario, con noindex), Aviso legal, Política de privacidad y Política de cookies (enlazadas desde el pie).
- `sitemap.xml` y `robots.txt` con el dominio https://sincro-lab.com.

## Formulario de contacto

Envía a FormSubmit (https://formsubmit.co/hola@jorgelaborda.es) con captcha, plantilla de tabla y un campo trampa (`_honey`). La primera vez que se envíe un mensaje, FormSubmit manda un correo de activación a esa dirección: hay que confirmarlo una vez. El valor `_next` se ajusta por JavaScript al dominio donde esté publicada la web.

## Textos legales

Aviso legal, privacidad y cookies llevan un comentario HTML (no visible) que indica que el texto está pendiente de revisión por un abogado. Los datos del titular proceden de las otras webs de Jorge Laborda (sexcalofrios.es y andadron.es).

## Pendiente

- **Dominio:** canonical, og:url, sitemap y robots usan https://sincro-lab.com. Si cambia, buscar y reemplazar.
- **Imágenes:** los héroes, las fotos de Quiénes somos y las ranuras son marcadores con ilustración SVG. Faltan capturas reales de la app, las dos fotos y una imagen Open Graph de 1200×630.
- **Textos que hay que contrastar con el producto:** plazo de unas 2 semanas, plantillas y mensajes automáticos, precios sugeridos según la demanda, aviso de errores de sincronización («En desarrollo» en la comparativa) y la afirmación de que los datos de la app no salen de Europa.
- **Revisión legal:** pasar las tres páginas legales al abogado.
- **Precios:** son orientativos, sin IVA, y no se explican aquí su base ni su cálculo.

## Cómo está hecha

Ver DESIGN.md (paleta, tipografía, retícula, movimiento, ilustración y qué distingue cada capítulo). Las fuentes están alojadas en `fonts/`: no se carga nada de terceros.
