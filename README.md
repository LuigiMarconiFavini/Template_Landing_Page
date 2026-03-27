# Flowly — Landing Page Template

Template de landing page para apps móviles. Stack: React + Vite + Tailwind CSS.

---

## Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) y la landing está lista.

---

## Estructura del proyecto

```
flowly/
├── index.html                  # Entry point HTML + fuentes de Google
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example                # Variables de entorno (copiá a .env)
└── src/
    ├── index.css               # ⭐ Variables de diseño (editá acá primero)
    ├── main.jsx
    ├── App.jsx                 # Ensambla todos los componentes
    └── components/
        ├── Navbar.jsx          # Sticky + glassmorphism + dark mode toggle
        ├── Hero.jsx            # Hero + phone mockup + video modal
        ├── LogoStrip.jsx       # Fila de logos de empresas
        ├── Stats.jsx           # Métricas animadas al scroll
        ├── Benefits.jsx        # Grid de 6 beneficios
        ├── Features.jsx        # Layout alternado con mockups
        ├── HowItWorks.jsx      # 3 pasos con línea conectora
        ├── Testimonials.jsx    # 3 tarjetas de testimonios
        ├── Waitlist.jsx        # ⭐ Formulario de email con Resend
        ├── Pricing.jsx         # Toggle mensual/anual, 3 planes
        ├── FAQ.jsx             # Accordion animado
        ├── Footer.jsx          # CTA final + store badges + links
        └── BackToTop.jsx       # Botón flotante volver arriba
```

---

## Personalización

### 1. Cambiar colores (toda la paleta en 3 líneas)

Editá `src/index.css`:

```css
:root {
  --color-primary:   #6366F1;  /* Color principal */
  --color-secondary: #8B5CF6;  /* Color secundario */
  --color-accent:    #EC4899;  /* Color de acento */
}
```

Todos los gradientes, botones, badges y texto de color heredan estas variables automáticamente.

### 2. Cambiar el nombre de la app

Buscá y reemplazá `Flowly` en todos los archivos:

```bash
# macOS / Linux
grep -rl "Flowly" src/ | xargs sed -i '' 's/Flowly/TuApp/g'

# Windows (PowerShell)
Get-ChildItem -Recurse src/ | Select-String "Flowly" | ForEach-Object { (Get-Content $_.Path) -replace "Flowly", "TuApp" | Set-Content $_.Path }
```

### 3. Cambiar tipografía

En `index.html`, reemplazá el link de Google Fonts:

```html
<!-- Antes -->
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans...">

<!-- Después (ejemplo con Sora) -->
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;700;800&display=swap">
```

Y en `tailwind.config.js`:

```js
fontFamily: {
  display: ['"Sora"', 'sans-serif'],  // Cambiá Plus Jakarta Sans
  body:    ['Inter', 'sans-serif'],
},
```

---

## Activar el Waitlist Form (Resend)

El formulario funciona en modo demo sin configuración. Para activar el envío real de emails:

### Paso 1 — Crear cuenta en Resend

1. Andá a [resend.com](https://resend.com) y creá una cuenta gratuita
2. Verificá tu dominio (o usá el dominio sandbox para pruebas)
3. Generá una API key en **API Keys → Create API Key**

### Paso 2 — Configurar variables de entorno

Copiá el archivo de ejemplo:

```bash
cp .env.example .env
```

Editá `.env`:

```env
VITE_RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
VITE_NOTIFY_EMAIL=tu@email.com
```

### Paso 3 — Reiniciar el servidor

```bash
npm run dev
```

> **Importante en producción:** No expongas la API key de Resend directamente en el frontend. Creá un endpoint propio (Next.js API route, Supabase Edge Function, Cloudflare Worker) que reciba el email y llame a Resend desde el servidor.

### Alternativa: Mailchimp

Si preferís Mailchimp, reemplazá la función `sendEmail` en `Waitlist.jsx` con:

```js
async function sendEmail(email) {
  const res = await fetch('/api/subscribe', {  // Tu endpoint
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  return res
}
```

---

## Activar el Video del Hero

En `Hero.jsx`, reemplazá la URL del iframe:

```jsx
// YouTube
src="https://www.youtube.com/embed/TU_VIDEO_ID?autoplay=1"

// Vimeo
src="https://player.vimeo.com/video/TU_VIDEO_ID?autoplay=1"
```

---

## Dark Mode

El dark mode está implementado con clases CSS en el elemento `<html>`. El toggle guarda la preferencia en `localStorage` y respeta `prefers-color-scheme` por defecto.

Para extender los colores en modo oscuro, editá las variables en `src/index.css`:

```css
.dark {
  --color-bg:      #0A0A12;   /* Fondo principal */
  --color-surface: #13131F;   /* Tarjetas y superficies */
  --color-border:  #1E1E30;   /* Bordes */
  /* ... */
}
```

---

## Build para producción

```bash
npm run build
```

Genera la carpeta `dist/` lista para deployar en:

- **Vercel:** `vercel --prod`
- **Netlify:** drag & drop de la carpeta `dist/`
- **GitHub Pages:** configurá el base path en `vite.config.js`

---

## Preguntas frecuentes

**¿Puedo usar esta plantilla para proyectos de clientes?**
Sí, podés usarla en proyectos comerciales propios y de clientes.

**¿Necesito saber React para modificarla?**
Conocimientos básicos de React son suficientes. Cada componente está aislado y comentado.

**¿Cómo agrego una nueva sección?**
1. Creá un archivo en `src/components/NuevaSeccion.jsx`
2. Importalo en `src/App.jsx`
3. Agregalo en el orden deseado dentro del `return`

**¿Es compatible con TypeScript?**
No de base, pero la migración es directa: renombrá los `.jsx` a `.tsx` y agregá los tipos correspondientes.

---

## Soporte

Si encontrás un bug o tenés una pregunta, abrí un issue en el repositorio.

---

*Hecho con React + Vite + Tailwind CSS*
