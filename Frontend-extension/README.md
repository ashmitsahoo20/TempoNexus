# TempoNexus Chrome extension

This directory contains the React/Vite frontend and Manifest V3 service worker for TempoNexus.

Set `VITE_BACKEND_URL` in `.env` to the deployed API origin before creating a release build. The Vite build updates `dist/manifest.json` host permissions from that value.

```powershell
npm ci
$env:VITE_BACKEND_URL="https://temponexus-api.onrender.com"
npm run lint
npm run build
```

Load the resulting `dist/` directory as an unpacked extension from `chrome://extensions`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
