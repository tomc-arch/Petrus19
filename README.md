# Petrus en 19 jours

Mini-app (PWA) d'apprentissage : le vin, Pomerol et la maison Petrus, en 10 minutes par jour, du 20 décembre 2026 au 7 janvier 2027 (rendez-vous le 8 janvier).

- **Aucune dépendance, aucun build** : HTML + CSS + JavaScript.
- **Hors-ligne** grâce à un service worker ; s'installe sur l'écran d'accueil.
- **Progression stockée sur le téléphone** (localStorage). Pas de compte, pas de serveur.

## Fichiers

| Fichier | Rôle |
|---|---|
| `content.js` | **Tout le contenu** : leçons, cartes, carte système, simulateur, glossaire, sources. C'est le fichier à modifier. |
| `app.js` | Logique : sessions, répétition espacée, carte, progrès, bilan. |
| `styles.css` | Apparence (clair / sombre). |
| `sw.js` | Cache hors-ligne (réseau d'abord, cache en secours). |
| `manifest.webmanifest`, `icons/` | Installation sur l'écran d'accueil. |

## Principes pédagogiques intégrés

- **Pré-test** le premier jour (se tromper avant d'apprendre aide à retenir).
- **Récupération active** : chaque session commence par des questions, pas par de la lecture.
- **Répétition espacée calée sur la date** : les intervalles se resserrent pour que tout soit revu au plus tard la veille (7 janvier).
- **Calibration** : on indique sa confiance avant chaque réponse ; une réponse juste « au hasard » ne fait pas progresser la carte.
- **Auto-explication et pensée systémique** : chaque leçon se termine par un lien causal de la carte à expliquer à voix haute.
- **Faits sourcés et analyses séparés** : chaque bloc porte la mention « Fait sourcé », « Analyse » ou « Conseil », avec sa source.

## Tester une date

Ajouter `?date=2026-12-26` à l'URL pour simuler un autre jour.

## Publier sur GitHub Pages

Settings → Pages → Source : « Deploy from a branch » → `main` / `(root)`.
