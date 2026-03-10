# But du projet

**Vous devez mettre en place une application internet et une application mobile permettant de jouer au jeu Just One, dont les règles sont données ci-dessous.**

Le joueur actif pioche une carte puis choisit un numéro au hasard entre 1 et 5 : il s’agit du mot mystère.

Les autres joueurs écrivent un mot sur leur tableau pour aider le joueur actif à deviner le mot. Attention, ils ne se concertent pas. Ces mêmes joueurs comparent leurs mots et éliminent ceux qui sont identiques !

Le joueur actif essaye de deviner le mot mystère avec les indices restants. Une partie se joue en 13 cartes.

Le but est d’obtenir le score le plus proche de 13. En cas de bonnes réponses, les joueurs marquent 1 point. En cas de mauvaises réponses, ils perdent la carte à deviner ainsi que la première carte de la pile : ils perdent donc 2 points. En cas de non-proposition, les joueurs perdent uniquement la carte à deviner, donc 1 point.

##  Fonctionnalités principales
Les principales fonctionnalités doivent permettre à différents utilisateurs humains de :

- s'authentifier pour pouvoir jouer à Just One ;
- créer une nouvelle partie ;
- rejoindre une nouvelle partie publique automatiquement ou une nouvelle partie privée à partir d'un identifiant ;
- reprendre une partie en cours ;
- configurer un nombre de joueurs sur une partie, pouvant aller de 3 à 20 ;
- configurer une partie pour la rendre publique (accessible à tous les joueurs) ou privée (identifiant nécessaire géré par l'application) ;
- configurer une partie selon un mode synchrone ou asynchrone ;
- configurer une partie selon un dictionnaire thématique de mots ou l'ensemble des mots renseignés dans l'application par les administrateurs ;
- consulter les parties terminées et accéder à leur score, aux mots proposés, aux mots éliminés et aux mots devinés ;
- consulter des statistiques en lien avec les parties jouées telles que le nombre de mots trouvés ou non, le nombre d'indices éliminés ou non, le nombre de parties remportées avec le nombre maximal de points, etc. ;
- consulter un classement des meilleurs joueurs selon le nombre de mots trouvés, le nombre d'indices non éliminés et le nombre de parties remportées avec le nombre maximal de points ;
- gérer différents utilisateurs avec :
    - des joueurs, qui peuvent jouer à différentes parties, accéder à leur historique des parties jouées et consulter leurs statistiques de jeu ou les classements disponibles ;
    - des administrateurs qui peuvent consulter des statistiques de jeu à l'échelle d'un ou plusieurs joueurs ainsi que les classements et historiques des parties jouées, arrêter une partie en cours, gérer les joueurs inscrits, et enfin, gérer les dictionnaires permettant au jeu de prendre place.

Votre application mobile est uniquement destinée aux joueurs : il n'est pas question que celle-ci soit utilisée par les administrateurs pour gérer le jeu. Votre application internet sera quant à elle utilisée par les joueurs et les administrateurs. Vous veillerez enfin à ce que votre application internet soit compatible avec les navigateurs des smartphones et des tablettes.

##  Fonctionnalités secondaires
Vous devez modifier votre application de telle sorte à pouvoir ajouter librement autant de joueurs IA que voulu sur les parties. Ces joueurs basés sur une IA auront trois modes de fonctionnement à définir lors de leur ajout :

- **mode facile** : une IA proposera un mot synonyme du mot à deviner selon un dictionnaire des synonymes que les administrateurs de vos applications peuvent gérer. Ce mot devra nécessairement être différent de celui-ci proposé par les autres joueurs, qu'il s'agisse de joueurs humains ou de joueurs IA. Si c'est à cette IA de deviner un mot, alors elle s'appuiera sur les dictionnaires de synonymes pour proposer le mot le plus proche de tous les indices fournis.
- **mode normal** : une IA basée sur une LLM (type ChatGPT) proposera un mot en lien avec le mot à deviner. Si c'est à cette IA de deviner un mot, alors elle s'appuiera sur sa LLM pour proposer le mot le plus proche de tous les indices fournis.
- **mode difficile** : une IA basée sur une LLM (type ChatGPT) proposera un mot ayant un lien avec le mot à deviner mais qui doit induire en erreur le joueur devant deviner un mot. Si c'est à cette IA de deviner un mot, alors elle s'appuiera sur sa LLM pour proposer le mot le plus proche de tous les indices fournis.
Lorsque différents joueurs IA sont ajoutés sur une partie, ils peuvent avoir des modes différents et doivent aussi avoir un pseudonyme leur permettant d'être confondu avec des joueurs humains.










Arborescence App Lourde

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

