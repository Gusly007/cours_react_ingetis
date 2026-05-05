# Progression pédagogique – Cours React

## 1. Présentation générale

**Intitulé du cours :** Introduction à React et aux composants

**Public visé :** apprenants débutants à intermédiaires en développement web, disposant déjà de bases en HTML, CSS et JavaScript.

**Pré-requis :**
- manipuler les variables, fonctions, conditions et événements en JavaScript ;
- comprendre le DOM et la structure d’une page HTML ;
- savoir utiliser un terminal et un éditeur de code.

**Finalité du cours :**
Ce cours a pour objectif de faire découvrir la logique de développement avec React à travers une progression centrée sur :
- JSX ;
- les composants fonctionnels ;
- la structuration d’une application React ;
- les interactions entre composants ;
- la transmission de données via les props.

**Logique pédagogique observée dans le dossier :**
L’arborescence du dossier montre une progression cohérente en trois blocs :
1. **Introduction à React** ;
2. **Mise en place d’une application avec Create React App** ;
3. **Communication entre composants avec les props**.

Cette progression va du plus simple au plus structurant :
- découverte de React et de JSX ;
- création et rendu de composants ;
- organisation d’un projet React ;
- interactions et composition de composants ;
- paramétrage des composants par les props.

---

## 2. Compétences visées

À l’issue de ce cours, l’apprenant sera capable de :
- expliquer le rôle de React dans le développement front-end ;
- distinguer bibliothèque et framework ;
- écrire du JSX simple et conditionnel ;
- créer, exporter, importer et rendre des composants fonctionnels ;
- utiliser une structure de projet React générée avec `create-react-app` ;
- décomposer une interface en composants ;
- faire communiquer des composants parent / enfant ;
- transmettre et exploiter des `props` ;
- réaliser un mini-projet React simple.

---

## 3. Analyse du contenu du dossier

L’analyse du dossier met en évidence les ressources pédagogiques suivantes :

### Bloc A – Introduction à React
- `A-introduction_react/01-JSX`
- `A-introduction_react/02-composant`
- `A-introduction_react/03-composant_and_advanced_jsx`

### Bloc B – Mise en place d’une application React
- `B-create-react-app/01-configuration`
- `B-create-react-app/02-interactions_composants`
- `B-create-react-app/03-renvoyer_autre_composant`
- `B-create-react-app/04-composant_et_fonction`

### Bloc C – Props
- `C-props/01-props`
- `C-props/02-manipulation_props`
- `C-props/noms_de_proprietes_calcules.md`

### Ressources complémentaires repérées
- un support de cours : `documents/support_cours_react.docx`
- une introduction rédigée : `documents/Introduction_react_js_19.md`
- des projets pratiques :
  - composant simple avec Webpack ;
  - projet `owlApp` ;
  - projet `my_first_app` ;
  - projet `animalfun` ;
- un fichier d’annotation lié à l’évaluation TP : `points_supplementaire_tp.txt`

---

## 4. Progression pédagogique proposée

> Cette progression est reconstruite à partir du contenu réel du dossier. Elle peut servir de base à un déroulé sur **2 à 3 journées**, ou être ventilée sur plusieurs séances plus courtes.

## Séquence 1 – Découvrir React et comprendre JSX

### Objectifs d’apprentissage
- Comprendre ce qu’est React.
- Identifier le rôle de JSX.
- Faire le lien entre HTML, JavaScript et JSX.
- Produire ses premières expressions JSX.

### Contenus abordés
- définition de React ;
- bibliothèque vs framework ;
- intérêt de React dans la construction d’interfaces ;
- introduction au DOM virtuel ;
- syntaxe JSX ;
- expressions dynamiques dans JSX ;
- conditions et événements simples en JSX.

### Ressources du dossier mobilisées
- `documents/Introduction_react_js_19.md`
- `COURS/A-introduction_react/01-JSX/README.md`
- `condition.jsx`
- `event.jsx`
- `syntaxe.jsx`
- `index.html`

### Activités pédagogiques possibles
- lecture guidée d’un exemple JSX ;
- comparaison HTML / JSX ;
- correction d’erreurs de syntaxe ;
- mini-exercices sur les expressions, conditions et événements.

### Compétences travaillées
- lire du JSX ;
- écrire un rendu simple ;
- injecter des valeurs dynamiques ;
- comprendre les différences entre HTML et JSX.

### Évaluation formative
- exercice court : corriger ou compléter un composant JSX simple ;
- questions orales sur l’utilité de React et de JSX.

---

## Séquence 2 – Créer et rendre des composants fonctionnels

### Objectifs d’apprentissage
- Comprendre ce qu’est un composant React.
- Créer un composant fonctionnel.
- Utiliser `return`, `export`, `import`, `createRoot()` et `render()`.
- Décomposer une interface en éléments réutilisables.

### Contenus abordés
- notion de composant ;
- composant fonctionnel ;
- convention de nommage ;
- point d’entrée `index.js` ;
- composant racine ;
- import / export ;
- rendu dans le DOM ;
- découpage d’interface.

### Ressources du dossier mobilisées
- `COURS/A-introduction_react/02-composant/README.md`
- `COURS/A-introduction_react/02-composant/pratique/src/App.js`
- `COURS/A-introduction_react/02-composant/pratique/src/index.js`
- `webpack.config.js`

### Activités pédagogiques possibles
- créer un premier composant `Hello` ;
- afficher ce composant dans la racine React ;
- créer plusieurs composants d’interface ;
- faire identifier les rôles de `App.js` et `index.js`.

### Compétences travaillées
- créer un composant simple ;
- organiser du code React minimal ;
- relier composant et rendu navigateur.

### Évaluation formative
- TP guidé : créer une interface composée de plusieurs blocs réutilisables.

---

## Séquence 3 – Approfondir JSX et intégrer de la logique dans les composants

### Objectifs d’apprentissage
- Utiliser JSX multiligne.
- Manipuler des variables dans un composant.
- Intégrer une logique simple avant le `return`.
- Utiliser les conditions pour varier l’affichage.

### Contenus abordés
- JSX multiligne ;
- parenthèses dans le `return` ;
- utilisation d’objets et d’attributs ;
- calculs simples dans un composant ;
- rendu conditionnel ;
- bonnes pratiques de lisibilité.

### Ressources du dossier mobilisées
- `COURS/A-introduction_react/03-composant_and_advanced_jsx/README.md`
- `pratique/A-variable-et-composant/enonce.md`
- projet `owlApp`

### Activités pédagogiques possibles
- transformer un bloc HTML en composant JSX ;
- afficher dynamiquement une image via un objet JavaScript ;
- créer un composant avec contenu conditionnel ;
- réaliser le mini-exercice `owlApp`.

### Compétences travaillées
- structurer un composant plus riche ;
- injecter des données dans le JSX ;
- distinguer logique JavaScript et rendu JSX.

### Évaluation formative
- mini-TP individuel avec restitution de composant dynamique.

---

## Séquence 4 – Installer et comprendre la structure d’une application React

### Objectifs d’apprentissage
- Créer une application React avec `create-react-app`.
- Comprendre l’organisation générale d’un projet.
- Identifier le rôle des dossiers `public` et `src`.
- Lancer le projet en local.

### Contenus abordés
- installation de Node.js et npm ;
- commande `npx create-react-app` ;
- structure d’un projet React ;
- scripts de démarrage ;
- rôle de `App.js`, `index.js`, `package.json`.

### Ressources du dossier mobilisées
- `COURS/B-create-react-app/01-configuration/README.md`
- projet `my_first_app`
- fichiers `package.json`, `public/`, `src/`

### Activités pédagogiques possibles
- création d’un projet React en ligne de commande ;
- repérage collectif de l’arborescence ;
- modification du composant principal ;
- lancement et vérification dans le navigateur.

### Compétences travaillées
- initialiser un projet ;
- se repérer dans une arborescence React ;
- exécuter une application en développement.

### Évaluation formative
- exercice pratique : créer puis personnaliser une application React vierge.

---

## Séquence 5 – Interactions et composition de composants

### Objectifs d’apprentissage
- Décomposer une interface en plusieurs composants.
- Faire interagir l’utilisateur avec l’interface.
- Comprendre la circulation des données dans un projet React simple.

### Contenus abordés
- interaction utilisateur ;
- événements ;
- composition d’interface ;
- affichage conditionnel lié à une action ;
- composants spécialisés.

### Ressources du dossier mobilisées
- `COURS/B-create-react-app/02-interactions_composants/README.md`
- `pratique/instructions.md`
- `pratique/ETAPES.md`
- projet `animalfun`

### Activités pédagogiques possibles
- réalisation du projet **Animal Fun Facts** ;
- affichage d’informations au clic ;
- tirage aléatoire d’un contenu ;
- travail sur la séparation des données et de l’affichage.

### Compétences travaillées
- gérer des événements simples ;
- organiser les données d’une application ;
- découper une interface en composants cohérents.

### Évaluation formative
- TP semi-guidé : produire une interface interactive sur le même modèle.

---

## Séquence 6 – Renvoyer un composant dans un autre composant

### Objectifs d’apprentissage
- Comprendre l’imbrication de composants.
- Construire une interface à partir de composants parent et enfant.
- Renforcer la logique de composition React.

### Contenus abordés
- relation parent / enfant ;
- réutilisation d’un composant dans un autre ;
- construction d’une interface par assemblage.

### Ressources du dossier mobilisées
- `COURS/B-create-react-app/03-renvoyer_autre_composant/README.md`
- `COURS/B-create-react-app/04-composant_et_fonction/README.md`

### Activités pédagogiques possibles
- intégrer un composant `Button` ou `Card` dans `App` ;
- créer une interface à partir de plusieurs briques ;
- expliquer l’intérêt de la composition par rapport à un composant monolithique.

### Compétences travaillées
- réutiliser un composant ;
- concevoir une hiérarchie de composants ;
- rendre du code plus maintenable.

### Évaluation formative
- exercice de restructuration : découper un composant trop long en sous-composants.

---

## Séquence 7 – Comprendre et manipuler les props

### Objectifs d’apprentissage
- Comprendre le rôle des `props`.
- Passer des données d’un composant parent à un composant enfant.
- Afficher et exploiter ces données dans le composant enfant.
- Mettre en œuvre un affichage conditionnel piloté par les props.

### Contenus abordés
- définition des `props` ;
- passage d’attributs ;
- lecture via `props.nom` ;
- déstructuration ;
- props et affichage conditionnel ;
- immutabilité des props ;
- réutilisation de composants paramétrables.

### Ressources du dossier mobilisées
- `COURS/C-props/01-props/README.md`
- `COURS/C-props/02-manipulation_props/README.md`
- `COURS/C-props/noms_de_proprietes_calcules.md`

### Activités pédagogiques possibles
- construire un composant `Product` ou `Greeting` paramétrable ;
- créer plusieurs instances d’un même composant avec des données différentes ;
- afficher des contenus différents selon les props reçues ;
- relier props et logique JavaScript avancée.

### Compétences travaillées
- passer des données entre composants ;
- personnaliser l’affichage ;
- rendre un composant réutilisable.

### Évaluation formative
- exercice individuel : créer une carte profil ou produit alimentée par props.

---

## 5. Proposition de déroulé synthétique

## Option A – Formation sur 2 jours

### Jour 1
- Introduction à React
- JSX
- composants fonctionnels
- rendu dans le DOM
- JSX avancé et logique dans les composants
- premier mini-TP

### Jour 2
- création d’une application avec `create-react-app`
- structure d’un projet React
- interactions entre composants
- composition parent / enfant
- props
- mini-projet final

## Option B – Formation sur 3 jours

### Jour 1
- présentation de React
- JSX
- premiers composants
- rendu d’un composant simple

### Jour 2
- JSX avancé
- logique dans les composants
- création d’une application React
- structure du projet
- premiers exercices pratiques

### Jour 3
- interactions entre composants
- composition
- props
- mini-projet de synthèse
- correction et bilan

---

## 6. Modalités pédagogiques recommandées

- alternance de démonstrations et de pratique immédiate ;
- progression par mini-exercices puis mini-projets ;
- verbalisation régulière des notions parent / enfant / props ;
- correction collective des erreurs fréquentes de syntaxe JSX ;
- mise en activité à chaque changement de notion.

---

## 7. Modalités d’évaluation

### Évaluation formative
- questions orales ;
- corrections collectives ;
- mini-exercices de fin de séquence ;
- observation en TP.

### Évaluation sommative possible
- réalisation d’une petite application React comportant :
  - au moins 3 composants ;
  - un affichage dynamique en JSX ;
  - une interaction utilisateur ;
  - un passage de props entre composants.

### Critères d’évaluation
- respect de la syntaxe JSX ;
- bonne séparation en composants ;
- compréhension de la logique parent / enfant ;
- usage correct des props ;
- qualité de l’organisation du code.

---

## 8. Points forts du support analysé

Le dossier présente plusieurs qualités pédagogiques :
- une progression graduelle ;
- des exemples concrets ;
- plusieurs projets pratiques ;
- une montée en complexité cohérente ;
- un bon équilibre entre notions théoriques et mise en application.

---

## 9. Points d’amélioration recommandés

Pour rendre le cours encore plus exploitable dans un cadre de formation, il serait pertinent d’ajouter :
- un cadrage explicite du niveau visé ;
- une durée estimée par séquence ;
- des objectifs opérationnels formulés séance par séance ;
- une grille d’évaluation de TP ;
- une conclusion de module avec compétences acquises ;
- éventuellement une ouverture vers `state`, `useState`, `useEffect` et le routage pour une suite de parcours.

---

## 10. Conclusion

Le dossier analysé correspond à un **cours d’initiation à React bien structuré**, centré sur les fondamentaux indispensables avant l’apprentissage des hooks et de la gestion d’état.

La progression pédagogique reconstruite montre une logique claire :
1. découvrir React ;
2. comprendre JSX ;
3. créer des composants ;
4. structurer un projet ;
5. faire interagir les composants ;
6. transmettre des données avec les props.

Ce support est donc exploitable comme base de cours pour une initiation sérieuse à React en formation supérieure, en bootcamp ou en remise à niveau front-end.
