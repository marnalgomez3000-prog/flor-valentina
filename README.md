# Floristería Valentina

Web estática de Floristería Valentina, construida con React y Vite.

## Desarrollo local

```bash
npm install
npm run dev
```

## Comprobaciones

```bash
npm run lint
npm run build
```

## Publicación

Cada cambio enviado a la rama `main` se compila y publica automáticamente en GitHub Pages mediante el workflow `.github/workflows/deploy-pages.yml`.

La web usa el prefijo del repositorio durante la compilación en GitHub Actions, por lo que funciona en:

`https://marnalgomez3000-prog.github.io/flor-valentina/`

Las imágenes del sitio se guardan en `public/images`; la web no necesita un servicio de backend para funcionar.
