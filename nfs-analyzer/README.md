# 🔬 Analyseur NFS — Intelligence Artificielle

Application web de vérification et suggestion de commentaires biologiques pour NFS.

---

## 🚀 Déploiement sur Vercel (gratuit) — 5 étapes

### Étape 1 — Créer un compte GitHub (si pas déjà fait)
→ https://github.com/signup

### Étape 2 — Créer un nouveau dépôt GitHub
1. Allez sur https://github.com/new
2. Nom du dépôt : `nfs-analyzer`
3. Cliquez **Create repository**
4. Uploadez tous les fichiers de ce dossier (glisser-déposer)

### Étape 3 — Créer un compte Vercel (gratuit)
→ https://vercel.com/signup
- Connectez-vous avec votre compte GitHub

### Étape 4 — Déployer
1. Sur Vercel, cliquez **Add New Project**
2. Importez le dépôt `nfs-analyzer`
3. Framework : **Vite** (détecté automatiquement)
4. Cliquez **Deploy**
5. ✅ Votre app est en ligne sur `nfs-analyzer.vercel.app`

### Étape 5 — Obtenir une clé API Anthropic
1. Allez sur https://console.anthropic.com
2. Créez un compte (5$ de crédit offerts)
3. Allez dans **API Keys** → **Create Key**
4. Copiez la clé (commence par `sk-ant-...`)

---

## 💻 Lancer en local (développement)

```bash
npm install
npm run dev
```

Ouvrez http://localhost:5173

---

## 💰 Coût estimé

| Usage | Coût mensuel |
|-------|-------------|
| 50 analyses/jour | ~$4-5/mois |
| 20 analyses/jour | ~$1.5-2/mois |
| Test (quelques analyses) | Gratuit (crédit offert) |

---

## 📁 Structure du projet

```
nfs-analyzer/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── index.css
    └── App.jsx        ← Application principale
```

---

## 🔒 Sécurité

- La clé API est stockée uniquement dans le `sessionStorage` du navigateur
- Elle n'est jamais envoyée à d'autres serveurs que `api.anthropic.com`
- Chaque utilisateur entre sa propre clé
