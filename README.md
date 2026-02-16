# TaskBoard

Mini-projet Angular pour la gestion de taches.

## Fonctionnalites
- Authentification: login mock avec guard et token en localStorage.
- Dashboard: liste des taches, recherche, filtre statut, tri, pagination.
- CRUD: creation, modification, suppression de taches.
- UI: Angular Material, responsive.

## Stack Technique
- Framework: Angular (standalone components, lazy loading)
- UI: Angular Material
- Forms: Reactive Forms
- Data: HttpClient + Observable
- Backend: json-server

## Installation
1. Installer les dependances:
```bash
npm install
```

2. Lancer l'API mock:
```bash
npm run server
```

3. Lancer l'application:
```bash
npm start
```

## Tests et verification
- Lancer les tests unitaires:
```bash
npm test
```
- Build de verification:
```bash
npm run build
```
- Optionnel: test watch (developpement):
```bash
npm test
```

## Identifiants de test
- Email: `admin@test.com`
- Password: `admin`

## Architecture
- `core/`: services singletons, guards, interceptors, modeles.
- `shared/`: dossier optionnel pour composants/pipes reutilisables.
- `features/`:
  - `auth/`: login
  - `tasks/`: liste, details, formulaire
  - `not-found/`: page 404
