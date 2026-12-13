# Quiz App (React + Vite)

Application de quiz à choix multiples : feedback immédiat, score calculé automatiquement et récapitulatif des réponses.

## Lancer le projet

```bash
cd C:\Users\moham\Desktop\quiz-app
npm install
npm run dev
```

Puis ouvrir l'URL affichée (par défaut http://localhost:5173).

## Build de production

```bash
npm run build
npm run preview
```

## Structure

- `src/questions.js` — banque de questions (question, options, bonne réponse, explication)
- `src/App.jsx` — logique du quiz (état, score, résultat)
- `src/index.css` — styles
