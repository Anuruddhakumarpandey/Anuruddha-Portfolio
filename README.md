# Anuruddha Kumar Pandey — Portfolio

A responsive React + Vite developer portfolio.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract this folder.
2. Open the folder in VS Code.
3. Open the VS Code terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Personalize before publishing
- Replace `public/profile.png` with a new photo if needed (keep the same filename).
- Update contact and profile links in `src/data.js`.
- Add verified public repository/demo URLs to the relevant project objects in `src/data.js`.
- The resume PDF is stored in `public/Anuruddha_Kumar_Pandey_Resume.pdf` and is linked from the hero section.

## Deploy to Vercel
1. Push the project folder to a new GitHub repository.
2. Import that repository into Vercel.
3. Framework preset: Vite; build command: `npm run build`; output directory: `dist`.
4. Deploy.

The contact section uses a mailto link, so it opens the visitor's configured email application. It does not store form submissions on a server.
