# Checklist manuelle InfinityFree

Compare le contenu de ce fichier avec le dossier `htdocs` sur InfinityFree.

## Racine de htdocs

Ces fichiers/dossiers doivent etre directement dans `htdocs`, pas dans un sous-dossier `deploy-infinityfree`.

- `.htaccess`
- `index.html`
- `assets/`
- `api/`
- `database.sql`
- `README.md`
- `DEPLOY_INFINITYFREE.md`

Dans `assets/`, tu dois avoir au minimum :

- `index-CUm3pFGC.js`
- `index-DVdhP-ut.css`

## htdocs/api

- `.htaccess`
- `admin/`
- `config/`
- `public/`
- `uploads/`
- `vendor/`
- `logs/`
- `sessions/`

## htdocs/api/admin

- `login.php`
- `logout.php`
- `check_auth.php`
- `update_profile.php`
- `upload_photo.php`
- `upload_cv.php`
- `projects_crud.php`
- `skills_crud.php`
- `languages_crud.php`
- `certifications_crud.php`
- `education_crud.php`
- `messages.php`

## htdocs/api/public

- `get_profile.php`
- `get_projects.php`
- `get_skills.php`
- `get_education.php`
- `get_certifications.php`
- `get_languages.php`
- `contact.php`

## htdocs/api/config

- `.htaccess`
- `bootstrap.php`
- `crud.php`
- `database.php`
- `database.example.php`
- `mail.php`
- `mail.example.php`

Important : `database.php` doit contenir les identifiants MySQL InfinityFree. Ne l'ecrase pas si tu l'as deja configure correctement.

## htdocs/api/uploads

- `.htaccess`
- `profile/`
- `projects/`
- `cv/`

Dans `cv/`, tu peux avoir :

- `CV_IMRANE_CHAHLANE.pdf`

## htdocs/api/vendor

Le dossier `vendor` doit contenir au minimum :

- `autoload.php`
- `composer/`
- `phpmailer/`

Si `vendor/autoload.php` manque, le formulaire de contact ne pourra pas utiliser PHPMailer.

## Tests apres upload

Teste ces URLs dans le navigateur :

- `https://imranechahlane.rf.gd/api/public/get_profile.php`
- `https://imranechahlane.rf.gd/api/public/get_projects.php`
- `https://imranechahlane.rf.gd/api/admin/check_auth.php`

Resultat attendu :

- Les routes `public` doivent afficher du JSON avec `success: true`.
- `check_auth.php` doit afficher du JSON avec `success: false` et `Authentification requise` si tu n'es pas connecte.
- Si une URL affiche la page d'accueil React, le fichier PHP correspondant manque dans `htdocs`.

