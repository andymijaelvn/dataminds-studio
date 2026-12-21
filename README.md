# Dataminds Studio · Web de ventas

Web en React (Vite) con animaciones:
- pantalla de carga con contador;
- esfera 3D (Three.js);
- scroll suave (Lenis);
- animaciones al hacer scroll (GSAP);
- cursor personalizado;
- texto que gira al pasar el mouse;
- sección de trabajos en scroll horizontal;
- cotizador con IGV que envía la cotización por WhatsApp.

## 1. Lo primero que debes editar

Todo el contenido está en **`src/data/content.js`**:

- `WHATSAPP`: tu número con código de país, sin `+` ni espacios. Ejemplo: `'51987654321'`.
- `EMAIL`: tu correo de contacto.
- Precios, planes, extras del cotizador, servicios, pasos y preguntas frecuentes.

El espacio para logos de clientes está en `src/components/About.jsx`. Pon logos solo si cada empresa te dio permiso.

## 2. Trabajar en tu computadora

Necesitas Node.js 18 o más nuevo.

```bash
npm install      # una sola vez
npm run dev      # abre la web en http://localhost:5173 y se recarga sola al guardar
```

## 3. Generar la versión para subir

```bash
npm run build
```

Esto crea la carpeta **`dist/`**. Esa carpeta es la web lista para publicar.

## 4. Subir a Hostinger

1. Entra a hPanel → **Sitios web** → tu dominio → **Administrador de archivos**.
2. Abre la carpeta **`public_html`** y borra el `index.html` de ejemplo si hay uno.
3. Sube **todo lo que está dentro de `dist/`** (no la carpeta `dist` en sí): `index.html`, `favicon.svg`, `.htaccess` y la carpeta `assets`.
   Si subes el zip "para subir", usa la opción **Extraer** dentro de `public_html`.
4. Activa el SSL (candado) en hPanel → **Seguridad** → **SSL**, si aún no lo tienes.
5. Abre tu dominio. Si ves la versión antigua, recarga con Ctrl + F5.

Cada vez que cambies algo: `npm run build` y vuelve a subir el contenido de `dist/`.

## Estructura

```
src/
  data/content.js        ← textos, precios, WhatsApp
  lib/motion.js          ← GSAP + scroll suave
  styles/base.css        ← colores, tipografías y estilos generales
  components/
    Loader               pantalla de carga 0–100%
    Cursor               cursor personalizado
    Nav                  menú (se esconde al bajar)
    Hero + HeroOrb       portada con esfera 3D
    Marquee              cinta de servicios que acelera con el scroll
    Manifesto            texto que se ilumina al bajar
    Works + Mockups      trabajos en scroll horizontal
    Services             lista 01–07 con vista previa que sigue al mouse
    Pricing              planes con inclinación 3D
    Quote                cotizador
    Process              tarjetas que se apilan
    About, Faq, Cta, Footer
```

## Colores y tipografías

Son los de la marca Dataminds, en `src/styles/base.css`: fondo `--ink` (#03060a) y `--navy` (#03182a), acento cian `--cy` (#8ff5f8), turquesa `--teal` (#0b98a6) y coral `--coral` (#ff7a5c). Tipografías: Oxanium (títulos), IBM Plex Sans (texto) y JetBrains Mono (etiquetas). Van incluidas en el proyecto, así que no dependen de Google Fonts.

El logo oficial está en `src/data/logo.js`. La intro de carga está en `src/components/Intro.jsx`: solo sale completa la primera vez que alguien entra; en visitas siguientes va más rápida.

## Accesibilidad

Si alguien tiene activada la opción "reducir movimiento" en su sistema, la web desactiva las animaciones y el scroll suave automáticamente.
