# Guide de deploiement

Le projet est d'abord pense pour fonctionner localement avec XAMPP, Apache, MySQL et phpMyAdmin. Il reste flexible pour un deploiement plus tard.

## Option 1 - Hebergement PHP classique

Exemples : Hostinger, o2switch, PlanetHoster, InfinityFree pour test, ou un hebergement PHP/MySQL equivalent.

C'est l'option la plus simple pour ce projet, car le backend utilise PHP + MySQL.

Etapes generales :

1. Lancez le build React :

```bash
cd frontend
npm install
npm run build
```

2. Envoyez le contenu de `frontend/dist` dans le dossier public de l'hebergement, par exemple `public_html`.

3. Envoyez le dossier `backend` sur l'hebergement.

4. Creez une base MySQL et importez `database.sql`.

5. Modifiez `backend/config/database.php` avec les identifiants MySQL de l'hebergement.

6. Creez `backend/config/mail.php` a partir de `mail.example.php`.

7. Ajustez l'URL API dans `frontend/.env` avant le build :

```text
VITE_API_BASE_URL=https://votre-domaine.com/backend/api
```

## Option 2 - Frontend Vercel/Netlify + backend PHP separe

Cette option separe React et PHP.

Frontend :

- Deployer le dossier `frontend` sur Vercel ou Netlify.
- Ajouter la variable d'environnement :

```text
VITE_API_BASE_URL=https://votre-backend.com/backend/api
```

Backend :

- Deployer `backend` sur un hebergement PHP/MySQL.
- Importer `database.sql`.
- Configurer `database.php` et `mail.php`.
- Adapter les headers CORS dans `backend/config/bootstrap.php` pour autoriser le domaine Vercel/Netlify.

## Option 3 - Transformation future en full stack moderne

Plus tard, le projet peut etre transforme vers une architecture moderne :

- Next.js pour frontend + routes serveur
- Supabase pour auth, base de donnees et storage
- Vercel pour le deploiement

Pour l'instant, garder PHP + MySQL est plus coherent avec XAMPP, phpMyAdmin et un apprentissage progressif.

## Recommandations avant mise en ligne

- Changer le mot de passe admin `admin123`.
- Remplir `mail.php` avec un vrai SMTP.
- Verifier que `backend/config/mail.php` n'est pas publie dans un depot Git public.
- Tester le formulaire de contact en production.
- Uploader une vraie photo de profil depuis l'admin.
- Verifier que les URLs GitHub, LinkedIn et CV fonctionnent.
