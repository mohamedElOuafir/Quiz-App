const questions = [
  {
    id: 1,
    question: "Quel est le langage principal utilisé pour développer avec React ?",
    options: ["Python", "JavaScript", "PHP", "Java"],
    correctIndex: 1,
    explanation:
      "React est une bibliothèque JavaScript. On peut aussi écrire du JSX, une syntaxe proche du HTML.",
  },
  {
    id: 2,
    question: "Qu'est-ce qu'un composant React ?",
    options: [
      "Un fichier CSS uniquement",
      "Une base de données",
      "Une fonction ou une classe qui retourne du JSX",
      "Un serveur web",
    ],
    correctIndex: 2,
    explanation:
      "Un composant est une brique réutilisable : une fonction qui retourne du JSX (ou une classe avec render).",
  },
  {
    id: 3,
    question: "Quel hook permet de gérer un état local dans un composant fonction ?",
    options: ["useEffect", "useState", "useContext", "useMemo"],
    correctIndex: 1,
    explanation:
      "useState retourne la valeur de l'état et une fonction pour la mettre à jour.",
  },
  {
    id: 4,
    question: "À quoi sert la prop spéciale « key » dans une liste React ?",
    options: [
      "À styliser les éléments",
      "À trier automatiquement la liste",
      "À aider React à identifier les éléments lors des re-rendus",
      "À chiffrer les données",
    ],
    correctIndex: 2,
    explanation:
      "La clé doit être unique et stable pour que React puisse suivre efficacement chaque élément.",
  },
  {
    id: 5,
    question: "Quel outil est couramment utilisé pour créer un projet React moderne rapidement ?",
    options: ["Vite", "MySQL", "Docker", "Webpack uniquement"],
    correctIndex: 0,
    explanation:
      "Vite est un outil de build très rapide, idéal pour démarrer un projet React.",
  },
  {
    id: 6,
    question: "Que fait useEffect avec un tableau de dépendances vide ([])?",
    options: [
      "Il s'exécute à chaque rendu",
      "Il s'exécute une seule fois après le premier rendu",
      "Il ne s'exécute jamais",
      "Il bloque le composant",
    ],
    correctIndex: 1,
    explanation:
      "Avec un tableau vide, l'effet est exécuté une fois après le montage du composant (et son nettoyage au démontage).",
  },
  {
    id: 7,
    question: "Quelle affirmation est vraie à propos du JSX ?",
    options: [
      "Le JSX est du HTML pur exécuté par le navigateur",
      "Le JSX est une syntaxe transformée en appels JavaScript",
      "Le JSX remplace le CSS",
      "Le JSX est obligatoire pour utiliser React",
    ],
    correctIndex: 1,
    explanation:
      "Le JSX est compilé (par exemple avec Babel ou Vite) en appels JavaScript comme React.createElement.",
  },
];

export default questions;
