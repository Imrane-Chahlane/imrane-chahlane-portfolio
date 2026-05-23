# Deploiement InfinityFree

Ce guide explique comment publier le portfolio React + PHP + MySQL sur InfinityFree.

## Etape 1 - Creer un compte InfinityFree

Creer un compte sur InfinityFree puis ouvrir le control panel.

## Etape 2 - Creer un hosting account

Creer un nouveau site avec un sous-domaine professionnel, par exemple :

```text
imranechahlane.infinityfreeapp.com
imrane-chahlane.infinityfreeapp.com
```

## Etape 3 - Creer une base MySQL

Depuis le control panel InfinityFree :

1. Ouvrir **MySQL Databases**.
2. Creer une base de donnees.
3. Noter les informations donnees par InfinityFree :
   - MySQL host
   - Database name
   - Username
   - Password

## Etape 4 - Importer la base

1. Ouvrir phpMyAdmin depuis InfinityFree.
2. Selectionner la base creee.
3. Importer le fichier :

```text
database.sql
```

Le fichier de deploiement ne contient pas `CREATE DATABASE`, car InfinityFree demande de creer la base depuis le panel.

## Etape 5 - Configurer la base PHP

Modifier :

```text
api/config/database.php
```

Remplacer les valeurs par celles du panel InfinityFree :

```php
return [
    'host' => 'sqlXXX.infinityfree.com',
    'dbname' => 'if0_xxxxx_portfolio',
    'username' => 'if0_xxxxx',
    'password' => 'YOUR_DATABASE_PASSWORD',
    'charset' => 'utf8mb4'
];
```

## Etape 6 - Configurer Gmail SMTP

Modifier :

```text
api/config/mail.php
```

Exemple :

```php
return [
    'smtp_host' => 'smtp.gmail.com',
    'smtp_username' => 'imranechahlane@gmail.com',
    'smtp_password' => 'YOUR_GMAIL_APP_PASSWORD',
    'smtp_port' => 587,
    'smtp_secure' => 'tls',
    'from_email' => 'imranechahlane@gmail.com',
    'from_name' => 'Portfolio Contact',
    'to_email' => 'imranechahlane@gmail.com'
];
```

Pour Gmail, utiliser un **App Password** et non le mot de passe normal du compte.

## Etape 7 - Uploader les fichiers

Uploader **le contenu** du dossier :

```text
deploy-infinityfree/
```

dans le dossier :

```text
htdocs
```

Important : il faut uploader le contenu du dossier, pas le dossier `deploy-infinityfree` lui-meme.

La racine `htdocs` doit contenir directement :

```text
index.html
assets/
.htaccess
api/
database.sql
```

## Etape 8 - Tester l'URL publique

Ouvrir :

```text
https://mon-domaine.infinityfreeapp.com
```

Le portfolio doit s'afficher directement, sans `/frontend` ni `/backend`.

## Etape 9 - Tester l'admin

Ouvrir :

```text
https://mon-domaine.infinityfreeapp.com/admin/login
```

Identifiants initiaux :

```text
username: admin
password: admin123
```

## Etape 10 - Changer le mot de passe admin

Changer immediatement le mot de passe apres la premiere connexion.

Pour generer un hash :

```bash
php -r "echo password_hash('NOUVEAU_MOT_DE_PASSE', PASSWORD_DEFAULT);"
```

Puis remplacer la colonne `password` dans la table `admins` avec le hash genere.

## Verification rapide

Tester :

- page d'accueil
- switch FR / EN
- telechargement du CV
- formulaire de contact
- login admin
- upload photo
- upload CV
- CRUD projets, competences, langues, formations et certifications
- messages dans le dashboard admin
