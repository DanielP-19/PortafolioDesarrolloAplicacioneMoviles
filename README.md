# Portafolio — Daniel Pimentel

Portafolio profesional de desarrollo de software construido con **Angular 22** (standalone components + signals) y preparado para **Firebase / Firestore**. Diseño editorial claro: papel marfil, tinta azul marino y acento terracota.

## Requisitos

- Node.js 20 o superior (probado con Node 26).
- npm 11 o superior.

## Desarrollo

```bash
npm install
npm start
```

La app queda disponible en `http://localhost:4200`.

## Build de producción

```bash
npm run build
```

El resultado se genera en `dist/portafolio/browser`.

## Editar el contenido

Todo el contenido vive en un solo archivo:

```
src/app/core/data/portfolio.data.ts
```

Ahí se editan:

- **profile**: nombre, rol, descripción, ubicación, disponibilidad, correo, CV y redes.
- **about**: párrafos, cita y datos rápidos de “Sobre mí”.
- **skillGroups**: grupos de habilidades y su nivel (Básico / Intermedio / Avanzado).
- **projects**: proyectos con problema, rol, funcionalidades, stack, capturas y enlaces.
- **experience**: trayectoria laboral.
- **education** y **certifications**: formación académica y certificados.
- **testimonials**: opiniones (la sección se oculta si está vacía).
- **articles**: artículos o publicaciones (disponible para ampliar).

Las imágenes y el CV se colocan en `public/`:

```
public/images/projects/   → capturas de proyectos (aiscontrol/)
public/files/             → CV en PDF
public/favicon.svg        → ícono del sitio
```

## Conectar Firebase (opcional)

El proyecto funciona sin Firebase: el contenido se toma de `portfolio.data.ts` y el formulario de contacto abre la aplicación de correo del visitante.

Para activar Firestore:

1. Crear un proyecto en <https://console.firebase.google.com>.
2. Agregar una app web y copiar el objeto `firebaseConfig`.
3. Reemplazar los valores `REPLACE_...` en `src/app/core/firebase.config.ts`.
4. Activar **Cloud Firestore** en modo producción.
5. Publicar las reglas incluidas:

   ```bash
   firebase deploy --only firestore:rules
   ```

6. (Opcional) Crear las colecciones `projects` y `testimonials` en Firestore. Si existen documentos, reemplazan el contenido local de esas secciones.

### Reglas incluidas

`firestore.rules` define:

- `projects` y `testimonials`: lectura pública, escritura deshabilitada.
- `contactMessages`: creación pública validada, lectura/edición/borrado deshabilitados.

## Despliegue en Firebase Hosting

1. Instalar el CLI (si no está): `npm install -g firebase-tools`.
2. Iniciar sesión: `firebase login`.
3. Verificar el ID del proyecto en `.firebaserc` (por defecto `daniel-pimentel-portafolio`).
4. Compilar y desplegar:

   ```bash
   npm run build
   firebase deploy
   ```

## Estructura

```
src/
├─ app/
│  ├─ components/        → navbar, hero, about, skills, projects, experience,
│  │                        education, testimonials, contact, footer
│  ├─ core/
│  │  ├─ data/           → contenido editable del portafolio
│  │  ├─ models/         → tipos TypeScript
│  │  ├─ services/       → PortfolioService y FirestoreService
│  │  └─ firebase.config.ts
│  ├─ shared/            → directiva de animación al hacer scroll
│  ├─ app.ts / app.html
│  └─ app.config.ts
├─ public/               → imágenes, CV, favicon, robots, sitemap
├─ index.html            → metadatos SEO/OG y fuentes
└─ styles.css            → sistema visual global (tokens, utilidades)
```

## Antes de publicar

1. Revisar que el CV en `public/files/` no incluya datos que no quieras publicar (el PDF actual contiene teléfono y cédula).
2. Actualizar el dominio real en `src/index.html` (canonical, Open Graph y JSON-LD), `public/robots.txt` y `public/sitemap.xml` si no se usa `daniel-pimentel-portafolio.web.app`.
3. Confirmar el ID del proyecto en `.firebaserc`.
4. Completar `src/app/core/firebase.config.ts` solo si se va a usar Firestore.
5. Revisar los proyectos y la experiencia en `portfolio.data.ts` antes de cada postulación.

## Notas

- SEO básico: metadatos, Open Graph, JSON-LD (`Person`), `robots.txt` y `sitemap.xml`.
- Accesibilidad: enlace “Saltar al contenido”, foco visible, navegación con teclado y soporte para `prefers-reduced-motion`.
- Rendimiento: Firebase se importa de forma dinámica y solo cuando se necesita.
