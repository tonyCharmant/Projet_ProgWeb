# Portfolio personnel — Tony Charmant Egerimana

Site portfolio statique réalisé dans le cadre du mini-projet de Programmation Web I. Il présente mon parcours, mes compétences, mes expériences, mes projets et mes centres d’intérêt à travers une page d’accueil et neuf pages complémentaires.

## Fonctionnalités

- Navigation commune entre les pages, avec un menu mobile et une indication de la page active.
- Présentation personnelle avec liens vers les projets, le contact, GitHub et LinkedIn.
- Pages dédiées au parcours, aux compétences, aux stages, aux événements et formations, aux matières et projets, aux passions, au quiz, au contact et au témoignage sur l’IIT.
- Quiz de 12 questions : les réponses manquantes sont signalées ; après soumission, le site affiche le score et les bonnes réponses.
- Effets d’interface en JavaScript : texte animé sur l’accueil, barres de compétences animées au défilement, révélation de cartes et effet de perspective sur les cartes interactives.
- Formulaire de contact qui prépare un courriel prérempli dans l’application de messagerie de l’utilisateur.

## Technologies

- HTML5 pour le contenu et la structure des pages.
- CSS3 pour la mise en page, les styles partagés et les adaptations aux écrans mobiles.
- JavaScript natif pour les interactions du menu, du quiz, du formulaire de contact et des animations.

Le projet n’utilise ni framework, ni gestionnaire de paquets, ni étape de compilation. Les polices Space Grotesk et Inter sont chargées depuis Google Fonts ; des polices de remplacement sont prévues dans la feuille de style.

## Structure du projet

```text
portfolio-web/
├── index.html                 # Accueil
├── css/
│   └── style.css              # Styles partagés
├── js/
│   └── script.js              # Interactions et animations
├── pages/
│   ├── parcours.html
│   ├── competences.html
│   ├── stages.html
│   ├── manifestations.html
│   ├── matieres.html
│   ├── passions.html
│   ├── quizz.html
│   ├── contact.html
│   └── temoignage.html
├── assets/
│   ├── img/                    # Portrait, diplôme et images des pages
│   ├── vds/                    # Vidéo utilisée dans le témoignage
│   └── report/
│       ├── homepage.png        # Capture de la page d’accueil
│       └── rapport.html        # Source HTML du rapport
├── Barème projet Web.pdf
├── Enoncé projet Web.pdf
└── Rapport projet Web.pdf
```

## Lancer le site en local

Aucune installation n’est nécessaire. Depuis la racine du projet, ouvrez `index.html` dans un navigateur. Vous pouvez aussi démarrer un serveur local avec Python :

```bash
python3 -m http.server 8000
```

Puis ouvrez <http://localhost:8000> dans votre navigateur. Arrêtez le serveur avec `Ctrl+C` dans le terminal.

## Notes

- Le formulaire de contact utilise `mailto:` : il ouvre un brouillon dans l’application mail configurée par le visiteur. Le site ne transmet ni ne stocke les messages sur un serveur.
- Les polices Google Fonts nécessitent une connexion Internet ; le contenu et les autres ressources du site sont servis depuis le projet.
- Ce README décrit le code présent dans ce dépôt ; il ne constitue pas un lien vers une version hébergée du site.
