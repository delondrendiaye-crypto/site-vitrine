# REHA Sofia 2026

Projet React/Vite isolé dans `sofia-book/` pour préserver le site vitrine actuel.

## Développement

```bash
cd sofia-book
npm install
npm run dev
```

## Compilation

```bash
cd sofia-book
npm run build
```

La sortie statique est générée dans `sofia-book/dist/`.

Les imports Meta AI `container:///mnt/data/src/assets/...` sont réécrits par Vite vers les images présentes à la racine du dépôt. Hors Meta AI, l'enregistrement de signets utilisant l'API `actions` peut être indisponible ; le livre reste consultable sans cette fonction.
