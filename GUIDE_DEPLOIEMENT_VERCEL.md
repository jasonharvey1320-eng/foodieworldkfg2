# Guide Complet : Déploiement sur Vercel (Plan Hobby)

Ce guide vous explique étape par étape comment déployer votre application React + Vite sur Vercel avec le plan Hobby.

## 📋 Prérequis

- Un compte GitHub, GitLab ou Bitbucket
- Votre projet doit être versionné avec Git
- Node.js installé localement (pour tester avant le déploiement)

---

## 🚀 Étape 1 : Préparer votre projet Git

### 1.1 Initialiser Git (si ce n'est pas déjà fait)

```bash
cd /home/fosso/afoodiefest-app-main
git init
```

### 1.2 Créer un fichier .gitignore (si nécessaire)

Assurez-vous que votre `.gitignore` contient au minimum :
```
node_modules/
dist/
.env.local
.env.*.local
.DS_Store
*.log
```

### 1.3 Ajouter et commiter vos fichiers

```bash
git add .
git commit -m "Initial commit - Prêt pour déploiement Vercel"
```

---

## 🌐 Étape 2 : Créer un dépôt sur GitHub/GitLab/Bitbucket

### Option A : GitHub (Recommandé)

1. Allez sur [github.com](https://github.com)
2. Cliquez sur le bouton **"+"** en haut à droite → **"New repository"**
3. Donnez un nom à votre dépôt (ex: `afoodiefest-app`)
4. Choisissez **Public** ou **Private** selon vos préférences
5. **Ne cochez PAS** "Initialize with README" (votre projet existe déjà)
6. Cliquez sur **"Create repository"**

### Option B : GitLab ou Bitbucket

Suivez le même processus sur [gitlab.com](https://gitlab.com) ou [bitbucket.org](https://bitbucket.org)

---

## 📤 Étape 3 : Pousser votre code vers le dépôt distant

```bash
# Remplacez USERNAME et REPO_NAME par vos informations
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

**Note** : Si vous utilisez SSH au lieu de HTTPS :
```bash
git remote add origin git@github.com:USERNAME/REPO_NAME.git
```

---

## 🔐 Étape 4 : Créer un compte Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur **"Sign Up"**
3. Choisissez **"Continue with GitHub"** (ou GitLab/Bitbucket selon votre choix)
4. Autorisez Vercel à accéder à votre compte
5. Complétez votre profil si nécessaire

---

## 🎯 Étape 5 : Déployer votre projet sur Vercel

### 5.1 Via l'interface web (Méthode recommandée)

1. Une fois connecté à Vercel, cliquez sur **"Add New..."** → **"Project"**
2. Vous verrez la liste de vos dépôts. Sélectionnez votre projet `afoodiefest-app`
3. Vercel détectera automatiquement que c'est un projet Vite
4. **Configuration du projet** :
   - **Framework Preset** : Vite (devrait être détecté automatiquement)
   - **Root Directory** : `./` (laisser par défaut)
   - **Build Command** : `npm run build` (déjà configuré dans `vercel.json`)
   - **Output Directory** : `dist` (déjà configuré dans `vercel.json`)
   - **Install Command** : `npm install` (déjà configuré)

5. **Variables d'environnement** (si vous en avez) :
   - Cliquez sur **"Environment Variables"**
   - Ajoutez vos variables si nécessaire (ex: `VITE_API_URL`, etc.)

6. Cliquez sur **"Deploy"**

### 5.2 Via la CLI Vercel (Alternative)

```bash
# Installer Vercel CLI globalement
npm install -g vercel

# Se connecter à Vercel
vercel login

# Déployer depuis le dossier du projet
cd /home/fosso/afoodiefest-app-main
vercel

# Suivez les instructions :
# - Set up and deploy? Y
# - Which scope? (choisissez votre compte)
# - Link to existing project? N (première fois)
# - Project name? (laissez le nom par défaut ou donnez-en un)
# - Directory? ./
# - Override settings? N
```

---

## ⚙️ Étape 6 : Configuration du plan Hobby

### 6.1 Vérifier votre plan

1. Allez dans **Settings** → **Billing** sur votre dashboard Vercel
2. Vérifiez que vous êtes sur le **plan Hobby** (gratuit)
3. Le plan Hobby inclut :
   - Déploiements illimités
   - Bandwidth : 100 GB/mois
   - Builds : 6000 minutes/mois
   - Domaine personnalisé (gratuit)

### 6.2 Configurer un domaine personnalisé (Optionnel)

1. Allez dans votre projet → **Settings** → **Domains**
2. Ajoutez votre domaine (ex: `votredomaine.com`)
3. Suivez les instructions pour configurer les DNS :
   - Ajoutez un enregistrement CNAME pointant vers `cname.vercel-dns.com`
   - Ou un enregistrement A pointant vers l'IP fournie par Vercel

---

## 🔄 Étape 7 : Déploiements automatiques

Vercel configure automatiquement les déploiements :

- **Production** : Déploie automatiquement à chaque push sur la branche `main` (ou `master`)
- **Preview** : Crée un déploiement de prévisualisation pour chaque Pull Request

### 7.1 Workflow recommandé

1. Créez une branche pour vos modifications :
   ```bash
   git checkout -b feature/ma-nouvelle-fonctionnalite
   ```

2. Faites vos modifications et commitez :
   ```bash
   git add .
   git commit -m "Ajout de nouvelle fonctionnalité"
   ```

3. Poussez vers GitHub :
   ```bash
   git push origin feature/ma-nouvelle-fonctionnalite
   ```

4. Créez une Pull Request sur GitHub
5. Vercel créera automatiquement un déploiement de prévisualisation
6. Une fois la PR mergée, Vercel déploiera automatiquement en production

---

## 🐛 Étape 8 : Résolution des problèmes courants

### Problème : Build échoue

**Solution** :
1. Vérifiez les logs de build dans Vercel Dashboard → **Deployments** → Cliquez sur le déploiement échoué
2. Vérifiez que toutes les dépendances sont dans `package.json`
3. Assurez-vous que le script `build` fonctionne localement :
   ```bash
   npm run build
   ```

### Problème : Routes 404 en production

**Solution** : Le fichier `vercel.json` est déjà configuré avec les rewrites nécessaires pour React Router. Si le problème persiste, vérifiez que votre `vercel.json` contient bien la configuration des rewrites.

### Problème : Variables d'environnement non chargées

**Solution** :
1. Allez dans **Settings** → **Environment Variables**
2. Ajoutez vos variables pour les environnements appropriés (Production, Preview, Development)
3. Redéployez le projet

### Problème : Images ou assets non chargés

**Solution** :
1. Vérifiez que vos assets sont dans le dossier `public/` ou `src/assets/`
2. Vérifiez les chemins dans votre code (utilisez des imports pour les assets dans `src/`)
3. Assurez-vous que les chemins sont relatifs et commencent par `/` pour les assets publics

---

## 📊 Étape 9 : Monitoring et Analytics

### 9.1 Vercel Analytics (Inclus dans Hobby)

1. Allez dans votre projet → **Analytics**
2. Activez Vercel Analytics si nécessaire
3. Consultez les métriques de performance

### 9.2 Logs de déploiement

- Consultez les logs dans **Deployments** → Cliquez sur un déploiement
- Les logs incluent les erreurs de build, les warnings, etc.

---

## 🔒 Étape 10 : Sécurité et bonnes pratiques

1. **Ne commitez jamais** :
   - Fichiers `.env` avec des secrets
   - Clés API
   - Tokens d'authentification

2. **Utilisez les Environment Variables de Vercel** pour tous les secrets

3. **Activez la protection de branche** sur GitHub pour `main` si nécessaire

---

## ✅ Checklist finale

Avant de considérer le déploiement comme terminé, vérifiez :

- [ ] Le projet build sans erreur localement (`npm run build`)
- [ ] Le projet est poussé sur GitHub/GitLab/Bitbucket
- [ ] Le projet est déployé sur Vercel
- [ ] Le site est accessible via l'URL fournie par Vercel
- [ ] Toutes les routes fonctionnent correctement
- [ ] Les images et assets se chargent correctement
- [ ] Les variables d'environnement sont configurées (si nécessaire)
- [ ] Le domaine personnalisé est configuré (si applicable)

---

## 📞 Support

- **Documentation Vercel** : [vercel.com/docs](https://vercel.com/docs)
- **Support Vercel** : [vercel.com/support](https://vercel.com/support)
- **Communauté** : [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

---

## 🎉 Félicitations !

Votre application est maintenant déployée sur Vercel ! Chaque modification que vous pousserez sur votre branche principale sera automatiquement déployée en production.

**URL de votre site** : `https://votre-projet.vercel.app`

---

*Dernière mise à jour : 2025*

