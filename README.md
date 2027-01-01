# CampusActivités

## Présentation
CampusActivités est une application mobile développée avec React Native et Expo.
Elle permet de consulter les activités organisées au sein de la faculté,
de voir les places disponibles et d'accéder aux détails de chaque activité.

## Technologies utilisées
- React Native
- Expo
- TypeScript
- Expo Router
- @expo/vector-icons

## Fonctionnalités
- Affichage des statistiques sur la page d'accueil.
- Consultation de la liste des activités.
- Filtrage par catégorie.
- Filtrage des activités disponibles.
- Affichage des détails d'une activité.
- Gestion des activités introuvables.
- Navigation avec Tabs et Stack.

## Structure du projet

- src/app : écrans et navigation
- src/components : composants réutilisables
- src/data : données locales des activités

## Données
Les activités sont stockées localement dans le fichier :
src/data/activites.ts

Aucune API externe n'est utilisée.

## Lancement du projet
1. Installer les dépendances avec npm install.
2. Lancer le projet avec npx expo start.
3. Scanner le QR code avec Expo Go.

## Réalisé dans le cadre du module
Développement mobile avec React Native - IAIL S5
Faculté Polydisciplinaire de Ouarzazate
