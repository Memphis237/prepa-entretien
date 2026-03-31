# Prepa Entretien

Site web de preparation aux entretiens, avec des sections de conseils (non verbal, para-verbal, attitudes, emotions, phrases a utiliser/eviter, tips) et des pages d apprentissage (cours, examens, dashboard, etc.).

## Stack

- React 19 + Vite 8 + TypeScript
- Tailwind CSS v4
- Motion (motion/react)
- Radix UI + composants UI (shadcn)
- Recharts (graphiques)

## Demarrage rapide

```powershell
npm install
npm run dev
```

Ouvre ensuite l URL affichee dans le terminal (souvent http://localhost:5173).

## Scripts utiles

```powershell
npm run dev     # demarrage en mode developpement
npm run build   # build de production
npm run preview # previsualisation du build
npm run lint    # lint
```

## Structure du projet

- src/App.tsx : point d entree de l application
- src/components/ : composants principaux
- src/components/ui/ : composants UI reutilisables
- src/styles/globals.css : styles globaux + configuration Tailwind

## Notes

- Les classes CSS proviennent de Tailwind. Le fichier `src/styles/globals.css` est importe dans `src/main.tsx`.
- Si un build echoue a cause de Tailwind sur Windows, essaie :

```powershell
npm rebuild @tailwindcss/oxide-win32-x64-msvc
```

## Licence

Non specifiee pour le moment.