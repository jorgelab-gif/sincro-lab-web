# Sincro Lab · web comercial (estática)

Sitio de varias páginas en HTML plano, con CSS modular (un archivo por componente en `css/`) y un único archivo de JavaScript (`js/main.js`) que solo se usa para el menú móvil y los acordeones de precios y preguntas frecuentes. Sin React, sin frameworks y sin paso de compilación.

## Páginas

| Menú | Archivo |
|---|---|
| Inicio | `index.html` |
| Cómo funciona | `como-funciona/index.html` |
| Funciones | `funciones/index.html` |
| Integraciones | `integraciones/index.html` |
| Precios | `precios/index.html` |
| Comparativa | `comparativa/index.html` |
| Blog | `blog/index.html` |

Los encabezados (H1, H2, H3), los títulos y las descripciones siguen la arquitectura de `20261215-1413-sincrolab-arquitectura-web-encabezados.md`. Los enlaces internos son absolutos desde la raíz (`/precios/`), así que hay que servir la carpeta desde la raíz de un servidor.

## Cómo verlo en local

Desde esta carpeta, con cualquiera de estas dos opciones:

```
python -m http.server 8080
npx serve .
```

Y abre http://localhost:8080/. (Si abres los archivos con doble clic no se cargarán los estilos, porque las rutas empiezan por `/`.)

## Pendiente

- **Imágenes reales.** Hoy cada página tiene un hueco con la etiqueta «Imagen pendiente» y el texto alternativo de la arquitectura (en `aria-label`). Al poner una imagen, sustituye el `<figure class="ph">` por un `<img>` con ese alt, con `width` y `height`. Falta también una imagen para Open Graph (`og:image`) y los iconos de aplicación (hoy solo hay `favicon.svg`).
- **Precios y textos de Precios.** Todos los importes y condiciones están marcados `[A CONFIRMAR]`: precio del plan base, periodicidad, IVA, permanencia, qué incluye cada plan, tarifa de personalización. También las respuestas del FAQPage de Precios (JSON-LD) llevan esa marca.
- **Plan a medida de 150 €.** Confirmar el nombre y si «Al Patio» es un plan o el cliente piloto (no publicar el nombre de un cliente sin permiso).
- **Otros datos por confirmar:** intervalo real de lectura de reservas en producción, plazo de puesta en marcha, rango de reservas que se importa al empezar, tiempos de respuesta del soporte y estado del piloto.
- **Estado de WhatsApp.** La web dice «en despliegue»; actualizar cuando esté activo en producción.
- **Páginas legales** (aviso legal, privacidad, cookies) y datos del titular: no existen todavía; el pie de página lo indica.
- **sitemap.xml y robots.txt:** pendientes.
- **Dominio.** Las URL canónicas y Open Graph usan `https://sincro-lab.com`. Confirmar el dominio definitivo y cambiarlo en las 7 páginas (buscar y reemplazar).
- **Comparativa.** Precios de terceros consultados el 15/12/2026; revisarlos antes de publicar.
- **Blog.** Los tres artículos iniciales aparecen como «Próximamente»; aún no están escritos.

## Reglas de contenido

- La palabra que designa al conector técnico aparece una sola vez en toda la web, en la nota técnica de Integraciones.
- Tono de consultor, tuteo, sin superlativos.
- Contacto: hola@sincro-lab.com.
