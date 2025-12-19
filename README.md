# Just One

Le joueur actif pioche une carte puis choisit un numéro au hasard entre 1 et 5 : il s’agit du mot mystère.

Les autres joueurs écrivent un mot sur leur tableau pour aider le joueur actif à deviner le mot. Attention, ils ne se concertent pas. Ces mêmes joueurs comparent leurs mots et éliminent ceux qui sont identiques !

Le joueur actif essaye de deviner le mot mystère avec les indices restants. Une partie se joue en 13 cartes.

Le but est d’obtenir le score le plus proche de 13. En cas de bonnes réponses, les joueurs marquent 1 point. En cas de mauvaises réponses, ils perdent la carte à deviner ainsi que la première carte de la pile : ils perdent donc 2 points. En cas de non-proposition, les joueurs perdent uniquement la carte à deviner, donc 1 point.


## Arborescence

Futur arborescence de l'application (les noms et composants peuvent changer)

```
JustOneApp/
├── client/ 
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── images/
│   │       ├── logo.png
│   │       ├── triangle.png
│   │       ├── title_triangle.png
│   │       └── marker.png
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   └── styles/
│   │   │       ├── menu.css
│   │   │       ├── game.css
│   │   │       ├── list.css
│   │   │       └── create_game.css
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   └── Modal.tsx
│   │   │   └── layout/
│   │   │       ├── Header.tsx
│   │   │       └── Footer.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── CreateGame.tsx
│   │   │   ├── Game.tsx
│   │   │   ├── Dictionnaire.tsx
│   │   │   ├── Player.tsx
│   │   │   ├── Card.tsx
│   │   │   └── NotFound.tsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   │
│   │   ├── routes/
│   │   │   └── AppRoutes.tsx
│   │   │
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   │
│   │   ├── App.tsx
│   │   ├── main.tsx      
│   │   └── index.css
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── README.md
│
├── server/  
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── gameController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── Game.js
│   │   ├── User.js
│   │   └── Word.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── gameRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── utils/
│   │   ├── db.js
│   │   └── logger.js
│   │
│   ├── app.js
│   ├── server.js
│   └── .env
│
├── package.json
└── README.md
```




### Arborescence Maquette App Lourde

```
Main Menu
├── Connexion
│   ├── Partie
│   │   └── Fin de partie
│   └── Création de Partie
│       ├── Dictionnaire
│       │   └── Mots
│       └── Joueurs IA
├── Règles
├── Historique
├── Paramètres
└── Leaderboard
```