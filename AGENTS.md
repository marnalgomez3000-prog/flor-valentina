# AGENTS.md

## Project Context

This is a user-owned static React and Vite website for Floristería Valentina. Keep changes focused on the user's request and preserve the existing design conventions.

## Key Files

- `src/`: application source.
- `src/lib/business.js`: business details and local image paths.
- `public/images/`: local website photography.
- `vite.config.js`: Vite and GitHub Pages base-path configuration.
- `.github/workflows/deploy-pages.yml`: GitHub Pages build and deployment.

## Working Notes

- Use `npm run dev` for local development.
- Run `npm run lint` and `npm run build` before finishing code changes.
- Keep the application deployable as a static site.
- Do not add backend dependencies unless the user explicitly requests them.
