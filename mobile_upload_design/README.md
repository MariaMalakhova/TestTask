# PDF upload & signing

React, TypeScript, Vite. Upload a PDF, call `POST /api/sign`, show the returned PDF in the page.

## Run locally

```bash
npm install
npm run dev
```

Starts Vite and the API on port 3001. The dev server proxies `/api` to that process.

## Build

```bash
npm run build
```

To try the production bundle: `npm run dev:server` in one shell, `npm run preview` in another.

## Scripts

| Command          | Description        |
|------------------|--------------------|
| `npm run dev`    | App + API          |
| `npm run build`  | Typecheck + bundle |
| `npm run preview`| Static preview     |
| `npm run test`   | Vitest watch       |
| `npm run test:run` | Vitest once      |
| `npm run lint`   | ESLint             |

## API

`POST /api/sign` — `multipart/form-data`, field name `pdf`. Response: `application/pdf`.

## Layout

- `src/` — UI, `signPdf`, hook
- `server/index.mjs` — Express + multer + pdf-lib
