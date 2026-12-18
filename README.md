# SportBooking

Application mobile de réservation de terrains de football (React Native, Expo, Node.js, Express, MongoDB, Cloudinary).

## Équipe
| Membre | Branche |
|---|---|
| Charaf Bouasrya | `charaf` |
| Nassim JABAL | `nassim` |
| Oussama NAZIHI | `oussama` |
| Taha BERJAL | `taha` |
| Adnan STAOUTI | `adnan` |

## Démarrage
1. Cloner le dépôt puis passer sur sa branche : `git checkout <prenom>`
2. Copier `.env.example` en `.env` (et `backend/.env.example` en `backend/.env`) puis renseigner les valeurs.
3. Les dépendances Expo sont installées pendant la Phase 1 avec `npx expo install` (expo, react, react-native, React Navigation, AsyncStorage, etc.).
4. Lancer l'application : `npx expo start`

## Organisation
- `src/` : application mobile (screens, components, navigation, context, services, utils, assets)
- `backend/` : API REST Node.js / Express (models, routes, controllers, services, middlewares, config)
- `rapport/` : rapports de chaque membre, un sous-dossier par prénom
- `docs/` : documentation et cahiers des charges (`cahiers_individuels/` : un cahier par membre)

## Workflow Git
Une branche par membre. `main` est protégée : chaque membre ouvre une Pull Request, et seul Nassim (propriétaire) la valide et la fusionne.
