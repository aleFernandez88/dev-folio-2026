# 📋 Handoff — Portfolio Alejandro Fernández
> Documento de contexto para continuar el proyecto sin empezar de cero.

---

## 👤 Cliente y objetivo

**Nombre:** Alejandro Fernández  
**Ubicación:** Montevideo / El Pinar, Uruguay  
**Perfil:** Frontend Developer + Diseñador Web + Docente en CoderHouse  
**Objetivo del portfolio:** Conseguir trabajo en una búsqueda laboral específica de **El Insuperable** (empresa uruguaya), orientada a: diseño gráfico/contenido visual, e-commerce, marketing digital y manejo de plataformas online.  
**Audiencia:** Recruiters, agencias, pequeñas empresas, búsquedas laborales en diseño web / e-commerce / marketing digital / branding / contenido / frontend.

---

## 🏗 Stack técnico

- **React + Vite** (no Next.js, deliberadamente — deploy a GitHub Pages)
- **TailwindCSS v3** con config extendida en `tailwind.config.js`
- **Framer Motion** para todas las animaciones
- **Lucide React** para íconos
- **Google Fonts:** Syne (display/headings), DM Sans (body), JetBrains Mono (código/labels)
- **Deploy target:** GitHub Pages con `base: '/alejandro-portfolio/'` en `vite.config.js`
- **Sin backend** — todo estático. El formulario de contacto simula envío (no tiene acción real aún).

---

## 🎨 Decisiones de diseño — por qué se tomaron

### Paleta
Elegida por Claude (el usuario pidió "sorpréndeme"):
- `#080B14` — ink (fondo principal)
- `#0D1117` — surface (fondo secciones alternas)
- `#6366F1` — indigo (acento primario)
- `#22D3EE` — cyan (acento secundario)
- `#A78BFA` — violet (acento terciario)
- Cada servicio/proyecto tiene su propio color de acento para diferenciación visual

### Tipografía
- **Syne** — display font, muy usada en portfolios de agencia 2025/2026, carácter fuerte
- **DM Sans** — body, legible y moderna sin ser genérica
- **JetBrains Mono** — labels, fechas, chips técnicos

### Estética general
El usuario pidió explícitamente **salir de lo "dev portfolio sobrio"** y hacer algo más **editorial/agencia creativa** — tipografías gigantes, fondos con elementos visuales, words en outline como marca de agua, sensación de revista de diseño. Esto fue un upgrade pedido expresamente en la segunda iteración.

### Avatar
SVG dibujado en código (no imagen real). El usuario eligió "avatar estilizado" sobre foto real. Tiene código/`</>` en la remera como detalle de identidad.

---

## 📁 Estructura de componentes

```
src/
├── App.jsx                  — Ensamblado de todo, incluye noise overlay
├── index.css                — Variables CSS, cursor custom, glitch, shimmer, glass-card, etc.
├── main.jsx
└── components/
    ├── Cursor.jsx           — Cursor personalizado (dot + ring con lag), solo desktop
    ├── Navbar.jsx           — Glassmorphism, scroll-aware, menú mobile hamburger
    ├── Hero.jsx             — ★ UPGRADEADO — ver detalle abajo
    ├── About.jsx            — ★ UPGRADEADO — ver detalle abajo
    ├── Services.jsx         — 6 cards con tilt 3D + spotlight cursor
    ├── Experience.jsx       — Timeline con SVG line que se dibuja al scroll
    ├── Projects.jsx         — ★ UPGRADEADO — ver detalle abajo
    ├── Teaching.jsx         — Cards CoderHouse, métricas, stats
    ├── Contact.jsx          — Form + socials + animated mesh gradient bg
    ├── Footer.jsx           — Minimal, scroll to top
    └── WhatsAppButton.jsx   — Flotante fixed, pulse verde, tooltip, mensaje pre-cargado
```

---

## ✅ Cambios realizados y por qué

### Iteración 1 — Build inicial completo
- Portfolio completo funcional desde cero
- Dark mode elegante, conservador, técnicamente sólido

### Iteración 2 — WhatsApp button
- Agregado `WhatsAppButton.jsx` como componente flotante fixed bottom-right
- Razón: mercado UY/LATAM prefiere WA sobre formulario. Baja fricción para contacto directo.
- Número placeholder: `598XXXXXXXX` — **el usuario debe reemplazarlo antes de deployar**

### Iteración 3 — Upgrade visual editorial (la más importante)
El usuario dijo que el portfolio era "demasiado formal / cotidiano" para una búsqueda creativa. Pidió más "show visual". Se reescribieron 3 componentes:

**Hero.jsx:**
- Nombre en tipografía enorme outline stroke (`ALEJANDRO`) + gradiente (`FERNÁNDEZ`)
- Palabra `CREATE` gigante en outline paralela al mouse (spring suave con `useMotionValue`)
- Ticker marquee animado al pie con servicios separados por `✦`
- Fondo con SVG de líneas diagonales + grid de puntos + radial gradients superpuestos
- Se eliminó el canvas de partículas (era bonito pero no aportaba al estilo editorial)

**About.jsx:**
- Títulos `HÍBRIDO` outline + `TÉCNICO + VISUAL` gradiente en tipografía masiva
- Número `01` gigante en outline detrás del card de skills
- Skill bars animadas con color propio por disciplina (se llenan al scroll con Framer)
- Forma circular SVG abstracta con parallax al fondo usando `useScroll` + `useTransform`
- Se reemplazaron los 4 trait cards del diseño original con grid más compacto

**Projects.jsx:**
- Heading editorial `TRABAJO` outline + `DESTACADO` gradiente
- Palabra `WORK` enorme como marca de agua de fondo
- Cards con borde que toma el color del proyecto al hover (antes era genérico)
- Placeholders SVG únicos por categoría (E-commerce, Branding, Contenido, Landing, IA, Dashboard)
- Número del proyecto como marca de agua dentro de cada visual SVG

---

## 🔗 Datos pendientes que el usuario debe completar

```js
// WhatsAppButton.jsx — línea 6
const WA_NUMBER = '598XXXXXXXX' // → número real sin + ni espacios

// Contact.jsx — array socials
{ href: '#' }  // → reemplazar todos los # con links reales de LinkedIn, GitHub, Instagram

// vite.config.js
base: '/alejandro-portfolio/'  // → cambiar si el repo de GitHub tiene otro nombre
```

---

## ❌ Cosas que se intentaron / descartaron

- **Canvas de partículas reactivas al mouse** — estaba en la primera versión del Hero. Se eliminó en el upgrade porque el estilo editorial no lo necesitaba y añadía peso visual sin aportar a la estética revista/agencia.
- **Foto real placeholder** — el usuario eligió avatar SVG. No volver a proponer imagen real a menos que él la mencione.
- **Colores tipo purple gradient on white** — evitados explícitamente. El skill de diseño prohíbe esto.
- **Inter/Roboto/Space Grotesk** — fuentes genéricas, no usar.

---

## 🧠 Preferencias y personalidad del usuario

- **Tono de conversación:** casual, directo, en español rioplatense ("vos", "te sigo", "dale")
- **Toma decisiones rápido** — cuando le gusta algo dice "sí" o "dale" sin mucho texto. Confiar en eso.
- **No hace falta preguntar de más** — si hay decisiones de diseño razonables, tomarlas y ejecutar. Solo preguntar en bifurcaciones reales.
- **Valora el show visual** sobre la sobriedad. Si hay duda entre conservador o impactante, ir por impactante.
- **Workflow preferido:** confirmar idea brevemente → preguntar solo lo esencial → ejecutar todo junto.
- **No le gusta lo genérico** — lo dijo explícitamente. Cualquier propuesta debe diferenciarse del "AI slop".

---

## 🚧 Lo que falta / posibles próximos pasos

Ninguno de estos fue pedido todavía, pero son los más probables:

1. **Links reales** — completar LinkedIn, GitHub, Instagram, email y número de WA
2. **SEO básico** — meta tags, og:image, description en `index.html`
3. **favicon personalizado** — actualmente no hay `favicon.svg` real en `/public`
4. **Formulario de contacto real** — integrar Formspree, EmailJS o similar para que el form funcione
5. **Deploy a GitHub Pages** — instrucciones ya están en el zip, falta ejecutar
6. **Foto real** — si el usuario consigue una foto profesional, reemplazar el avatar SVG
7. **Proyectos reales** — reemplazar placeholders de proyectos con screenshots o links reales
8. **Sección Experience** y **Teaching** — no fueron upgradeadas visualmente, podrían recibir el mismo tratamiento editorial si el usuario lo pide
9. **Optimización mobile** — se hizo responsive básico, pero no se testó en profundidad en mobile
10. **Modo claro** — no pedido, probablemente no necesario para este perfil

---

## 📦 Estado del zip

El archivo `alejandro-portfolio.zip` incluye:
- Todo el código fuente (`/src`)
- El build de producción (`/dist`) listo para deploy
- **Sin `node_modules`** — el usuario debe hacer `npm install` al descomprimir

```bash
# Para correr en local:
unzip alejandro-portfolio.zip
cd alejandro-portfolio
npm install
npm run dev

# Para deployar a GitHub Pages:
npm install --save-dev gh-pages
# Agregar al package.json:
#   "homepage": "https://TU-USUARIO.github.io/alejandro-portfolio"
#   "predeploy": "npm run build"
#   "deploy": "gh-pages -d dist"
npm run deploy
```

---

*Última actualización: Mayo 2026. Build verificado ✓ — 338KB JS, sin errores.*
