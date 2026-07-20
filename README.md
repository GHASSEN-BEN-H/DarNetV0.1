# DarNet — Prototype

Site d'annonces immobilières entre particuliers en Tunisie (prototype de démonstration).

Location & vente · appartements, maisons, villas, studios · messagerie interne · numéro de téléphone masqué révélable par le propriétaire · formulaire de dépôt détaillé (équipements, chambres, terrasse, parking) · inscription sécurisée avec code de vérification (simulée) · assistant et widget d'avis.

⚠️ **Prototype uniquement** : rien n'est enregistré sur un serveur. Les comptes, annonces et messages disparaissent quand on actualise la page. L'e-mail de vérification est simulé à l'écran.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Déployer gratuitement (Vercel)

1. Créez un compte sur https://github.com et un nouveau dépôt (« New repository »).
2. Cliquez « uploading an existing file » et glissez **tout le contenu de ce dossier** (pas le dossier lui-même) : `package.json`, `index.html`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `.gitignore`, `README.md` et le dossier `src`. Cliquez « Commit changes ».
3. Créez un compte sur https://vercel.com avec « Continue with GitHub ».
4. « Add New… → Project » → importez votre dépôt → « Deploy ». C'est tout : Vercel détecte Vite automatiquement.
5. Votre site est en ligne sur une adresse du type `darnet.vercel.app`.

## Mettre à jour un site déjà déployé

1. Sur la page de votre dépôt GitHub : « Add file → Upload files ».
2. Glissez les fichiers modifiés (par exemple `src/App.jsx`, `index.html`, `package.json`) : les fichiers **de même nom remplacent les anciens**.
3. Cliquez « Commit changes ». Vercel détecte le changement et **redéploie automatiquement** en 1 à 2 minutes — même adresse, nouvelle version.
