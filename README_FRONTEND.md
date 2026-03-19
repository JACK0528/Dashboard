## HAMMER Demo Frontend

This is the React + webpack frontend for the HAMMER demo UI.

### Requirements

- Node.js (recommended: LTS)

### Scripts

- `npm run dev`: start the webpack dev server
- `npm run build`: production build to `dist/`

### Run (dev)

```bash
npm install
npm run dev
```

The webpack dev server is configured to run on:

- `http://localhost:3008/` (see `webpack.config.js`)

### Build

```bash
npm run build
```

Output goes to `dist/`.

### Network calls used by the current UI

This is based on the current code in `src/pages/Home.jsx` and `src/pages/Demo.jsx`.

- **Local backend (hard-coded)**
  - `POST http://localhost:5001/api/hammer-analyze`
  - `POST http://localhost:5001/api/full-pipeline-analyze`

- **Gemini API (hard-coded)**
  - The UI calls the Google Generative Language API directly from the browser.
  - Location: `src/pages/Home.jsx`

### Notes

- **Hard-coded endpoints**: the backend base URL is currently hard-coded to `http://localhost:5001` in the frontend code.
- **Browser-side API key**: the Gemini request is made from the browser. If there is an API key in the URL, it is exposed to anyone who loads the page. If this repo is going public, remove it or move the call behind your own backend.


