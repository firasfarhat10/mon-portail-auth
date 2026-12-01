# Séance 8 — Authentification JWT avec Redux Toolkit et routes protégées

Suite du TP de la séance 7 (React Router + Axios + Express) : connexion JWT, session dans un slice Redux persistant et page `/nouveau` réservée aux membres connectés.

## Lancer le projet

```bash
npm install
npm run server   # Terminal 1 : API Express sur http://localhost:5000/api
npm run dev      # Terminal 2 : React sur http://localhost:5173
```

Compte de test : `etudiant@polytecsousse.tn` / `mern2026`

## Réalisé

| Étape | Fichiers |
|---|---|
| Serveur : login/register (bcrypt + `jwt.sign`) et middleware `protect` | `server/routes/authRoutes.js`, `server/middleware/authMiddleware.js`, `server/server.js` (POST/DELETE protégés, auteur = `req.user.name`) |
| 1. Slice `auth` persistant (localStorage) + store + `<Provider>` | `src/redux/authSlice.js`, `src/redux/store.js`, `src/main.jsx` |
| 2. Intercepteur Axios : `Authorization: Bearer` lu avec `store.getState()` | `src/services/api.js` |
| 3. Connexion : `api.post('/auth/login')` → `dispatch(loginSuccess)` → `navigate` | `src/pages/Login.jsx` |
| 4. Garde `<ProtectedRoute>` sur `/nouveau`, déconnexion dans la Navbar | `src/components/ProtectedRoute.jsx`, `src/App.jsx`, `src/components/Navbar.jsx` |
| Défi 1 : bouton Supprimer visible seulement si connecté | `src/pages/ArticleDetail.jsx` |
| Défi 2 : intercepteur de réponse, 401 → `logout()` + `/login` | `src/services/api.js` |
| Défi 3 : inscription `/register` puis publication signée avec le nom du compte | `src/pages/Register.jsx` |

## Vérifications effectuées

- Visiteur sur `/nouveau` → redirigé vers `/login` ; mauvais mot de passe → « Email ou mot de passe incorrect. »
- Connexion → nom dans la Navbar, `token` et `user` dans localStorage ; F5 sur `/nouveau` → session conservée.
- POST `/api/articles` envoyé avec `Authorization: Bearer eyJ…` → 201, auteur = « Etudiant Polytech ».
- Sans jeton : POST `/api/articles` → 401. Jeton falsifié → 401 → déconnexion automatique.
- Déconnexion → `state.auth` et localStorage vidés.
