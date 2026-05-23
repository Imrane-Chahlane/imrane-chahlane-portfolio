# Build notes

Commandes utilisees pour preparer la version InfinityFree :

```bash
cd frontend
npm install
npm run build
```

```bash
cd backend
composer install
```

La variable de production React est :

```text
VITE_API_BASE_URL=/api
```

Le contenu de `frontend/dist` doit etre place a la racine de `deploy-infinityfree/`.

Le backend PHP est place dans :

```text
deploy-infinityfree/api
```
