# Portfolio dynamique - Imrane Chahlane

Portfolio professionnel bilingue FR/EN avec vitrine publique, dashboard admin, backend PHP, MySQL, uploads photo/CV/projets et formulaire de contact avec PHPMailer.

## 1. Prerequis

- XAMPP avec Apache et MySQL
- Node.js LTS avec npm
- Composer
- phpMyAdmin ou un client MySQL
- PHP 8.1 ou plus recommande

## 2. Installation frontend

Depuis le dossier du projet :

```bash
cd frontend
npm install
npm run dev
```

Le site React sera disponible sur :

```text
http://localhost:5173
```

La configuration API se trouve dans :

```text
frontend/src/api/api.js
```

Par defaut :

```text
http://localhost/portfolio-imrane/backend/api
```

Vous pouvez creer `frontend/.env` a partir de `frontend/.env.example` si l'URL change.

## 3. Installation backend

1. Placez le projet dans :

```text
C:\xampp\htdocs\portfolio-imrane
```

2. Lancez Apache et MySQL depuis XAMPP.

3. Importez `database.sql` dans phpMyAdmin.

4. Installez PHPMailer :

```bash
cd backend
composer install
```

Le backend sera disponible sous :

```text
http://localhost/portfolio-imrane/backend/api
```

## 4. Configuration email

Copiez le fichier exemple :

```bash
cd backend/config
copy mail.example.php mail.php
```

Si `mail.php` existe deja, gardez-le et remplacez simplement les valeurs vides. Puis remplissez :

```php
SMTP_HOST
SMTP_USERNAME
SMTP_PASSWORD
SMTP_PORT
SMTP_FROM_EMAIL
SMTP_FROM_NAME
```

Pour Gmail, activez la validation en deux etapes puis creez un App Password. Utilisez cet App Password comme `SMTP_PASSWORD`, jamais le mot de passe principal du compte.

Si SMTP n'est pas configure, le formulaire de contact sauvegarde quand meme le message dans MySQL et retourne un warning indiquant que l'email n'a pas ete envoye.

## 5. Connexion admin

URL :

```text
http://localhost:5173/admin/login
```

Identifiants initiaux :

```text
username : admin
password : admin123
```

Changez immediatement ce mot de passe apres installation. Pour generer un nouveau hash :

```bash
php -r "echo password_hash('NOUVEAU_MOT_DE_PASSE', PASSWORD_DEFAULT);"
```

Puis remplacez la valeur `password` de l'admin dans la table `admins` via phpMyAdmin.

## 6. Modifier le portfolio

Depuis `/admin/dashboard`, vous pouvez modifier :

- informations personnelles, titres FR/EN et descriptions
- photo de profil
- CV PDF
- projets, images, technologies, descriptions FR/EN, liens GitHub/demo et visibilite
- competences avec categorie, niveau en pourcentage et visibilite
- langues avec niveau et pourcentage
- formations
- certifications
- messages recus via le formulaire de contact

## 7. Securite minimale incluse

- Connexion admin par session PHP
- Mot de passe admin hashe avec `password_hash`
- PDO avec requetes preparees
- Validation des champs principaux
- Uploads limites :
  - photo : jpg, jpeg, png, webp, maximum 3 MB
  - image projet : jpg, jpeg, png, webp, maximum 5 MB
  - CV : pdf uniquement, maximum 5 MB
- `backend/config/mail.php` est ignore par Git pour eviter d'exposer les secrets SMTP

## 8. Commandes utiles

Build frontend :

```bash
cd frontend
npm run build
```

Verifier la syntaxe PHP :

```bash
php -l backend/api/public/contact.php
```

Installer ou mettre a jour les dependances PHP :

```bash
cd backend
composer install
```

## 9. Package InfinityFree

La version prete a uploader sur InfinityFree est dans :

```text
deploy-infinityfree/
```

Avant de regenerer ce package :

```bash
cd frontend
npm install
npm run build
```

```bash
cd backend
composer install --no-dev --optimize-autoloader
```

Sur InfinityFree, uploader le contenu de `deploy-infinityfree/` dans `htdocs`.

La version production utilise :

```text
VITE_API_BASE_URL=/api
```

Les fichiers a remplir sur InfinityFree sont :

```text
api/config/database.php
api/config/mail.php
```

Le guide detaille est disponible ici :

```text
deploy-infinityfree/DEPLOY_INFINITYFREE.md
```
