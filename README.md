# las fecas 🌹 Wrapped 2026

Experiencia tipo Spotify Wrapped para el grupo de WhatsApp **las fecas 🌹**. Pensada para abrir en el celu desde el link del grupo, y también se ve bien en desktop.

Los números y las frases salen únicamente de los datos verificados de 2026 (1 de enero al 19 de diciembre).

## Correr en local

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
npm run preview
```

El build usa rutas relativas (`base: './'`), así que `dist/` funciona en Vercel en la raíz `/` y también en hosting estático. En Vercel: framework Vite, build `npm run build`, output `dist`.

## Controles

- Tocá los costados, deslizá, o usá Anterior / Siguiente
- En desktop: flechas izquierda y derecha
- El sonido arranca apagado; se prende con el botón de arriba
