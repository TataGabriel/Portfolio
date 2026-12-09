# Signalfolio

A responsive software engineer portfolio built with React, TypeScript, Vite, Tailwind-ready CSS tokens, Three.js, React Three Fiber, Framer Motion, and Lucide React.

## Install and run

Use Node.js 20 or newer. From the project folder, run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create a production build with:

```bash
npm run build
npm run preview
```

## Main dependencies

Runtime dependencies are installed from `package.json`: `react`, `react-dom`, `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`, and `lucide-react`. Development dependencies are `typescript`, `vite`, `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`, `@types/three`, and `@types/node`.

## Personalise the portfolio

Edit `src/data/content.ts` to replace the name, biography, contact details, social links, skills, services, and project placeholders. Add your CV at `public/cv.pdf`. Set `CONTACT_ENDPOINT` in the server environment when you connect an email provider. Without it, the form returns a documented demo response so the interface can be tested safely.

## Push to the existing GitHub repository

The destination is `https://github.com/TataGabriel/Portfolio.git` on `main`. After cloning or opening the repository, copy this project into it while keeping the repository's `.git` folder, then run:

```bash
git checkout main
git pull origin main
npm install
npm run build
git add .
git commit -m "Build premium 3D developer portfolio"
git push origin main
```

If the repository is empty, use:

```bash
git init
git branch -M main
git remote add origin https://github.com/TataGabriel/Portfolio.git
git add .
git commit -m "Build premium 3D developer portfolio"
git push -u origin main
```

If GitHub asks for authentication, use GitHub CLI with `gh auth login` or a personal access token. Do not commit `.env` files, API keys, or `node_modules`.
