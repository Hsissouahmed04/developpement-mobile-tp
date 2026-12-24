# CampusAPI — Chapitre 6, IAIL S5

Exemple pédagogique avec données fictives. Le serveur Node.js garde les données en mémoire; un redémarrage les réinitialise. Aucun compte ni authentification; ne pas exposer ce serveur sur Internet.

1. Installer Node.js LTS. Dans ce dossier, lancer `node serveur.mjs`. Tester `http://localhost:3000/evenements` sur l'ordinateur.
2. Dans un autre terminal, créer un projet Expo avec Expo Router : `npx create-expo-app@latest CampusAPI-mobile` (modèle par défaut). Vérifier la compatibilité SDK/Expo Go. Dans le nouveau projet, retirer uniquement les routes d'exemple du dossier app ou src/app, puis copier le dossier `src` fourni (ne conserver qu'une seule racine de routes). Garder les dépendances et la configuration Expo du projet généré. Si le modèle utilise les routes à la racine `app`, les déplacer/supprimer avant d'utiliser `src/app`.
3. Copier `.env.example` en `.env` à la racine du projet mobile. Remplacer l'IP par celle de l'ordinateur sur le même réseau Wi-Fi (Windows : `ipconfig`). Le téléphone doit pouvoir accéder au port 3000. Sur l'émulateur Android standard, utiliser `http://10.0.2.2:3000`; sur simulateur iOS, `http://localhost:3000` peut convenir. HTTP local : selon la plateforme et le build, une politique de sécurité ou une permission réseau peut bloquer la requête; privilégier un serveur HTTPS de test approuvé si nécessaire, sans désactiver globalement la sécurité. L'exemple cible Android/iOS natifs, pas Expo Web (CORS non configuré).
4. `npx expo start`, puis ouvrir le projet sur le téléphone. Recharger complètement après modification de .env. Le serveur HTTP et Metro sont deux processus distincts.
5. Attendu : 3 événements, 14 places. Ajouter « Atelier API », 6 places : 4 événements, 20 places. Réserver 1 place sur Design UI : 19 places. Supprimer Atelier API : 3 événements, 13 places. Arrêter le serveur puis actualiser : erreur; redémarrer, puis actualiser : état initial.

Le client relit la liste après les mutations. La réservation est une simplification pédagogique (un client à la fois); une application réelle exige une opération atomique côté serveur, authentification et contrôle d'accès. Aucun secret dans EXPO_PUBLIC_.

## Test automatisé

Dans le dossier CampusAPI, avec Node.js 22 ou une version LTS récente : `node test-api.mjs`. Le script démarre un serveur isolé sur le port 3109, vérifie les méthodes et statuts, puis arrête ce serveur. Il ne modifie pas les données d'un serveur déjà lancé sur le port 3000.

## Progression du TP6 guidé
Après avoir copié src dans le projet Expo, remplacer temporairement src/app/index.tsx par le contenu de index_lecture.tsx fourni à la racine de cette archive. Tester la lecture et l'actualisation. Pour l'étape 9, remettre le fichier src/app/index.tsx final de l'archive. Ne pas placer index_lecture.tsx dans le dossier des routes en plus de index.tsx. Le fichier est une version intermédiaire à copier, pas un nouvel écran. Les instructions détaillées sont dans le TP6 guidé.
