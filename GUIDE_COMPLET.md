# 🎯 GUIDE COMPLET - ÉTAPE PAR ÉTAPE

## 📋 SOMMAIRE
1. [Configuration Firebase](#1-configuration-firebase)
2. [Upload sur GitHub](#2-upload-sur-github)
3. [Sécurité et personnalisation](#3-sécurité)

---

## 1️⃣ CONFIGURATION FIREBASE

### A. Créer un compte Firebase

1. ✅ Allez sur : **https://firebase.google.com**
2. ✅ Cliquez sur **"Commencer"** (en haut à droite)
3. ✅ Connectez-vous avec votre compte Google
4. ✅ Cliquez sur **"Créer un projet"** ou **"Add project"**

### B. Configurer le projet

1. ✅ **Nom du projet** : `stanford-events` (ou votre nom)
2. ✅ Cliquez **"Continuer"**
3. ✅ **Google Analytics** : Décochez (pas nécessaire)
4. ✅ Cliquez **"Créer le projet"**
5. ✅ Attendez 30 secondes
6. ✅ Cliquez **"Continuer"**

### C. Activer Realtime Database

1. ✅ Menu de gauche : **"Build"** → **"Realtime Database"**
2. ✅ Cliquez **"Créer une base de données"**
3. ✅ **Emplacement** : Choisissez `europe-west1`
4. ✅ **Mode** : Sélectionnez **"Démarrer en mode test"**
5. ✅ Cliquez **"Activer"**

### D. Récupérer vos clés

1. ✅ Cliquez sur l'icône **⚙️** (Paramètres du projet)
2. ✅ Descendez jusqu'à **"Vos applications"**
3. ✅ Cliquez sur l'icône **</>** (Web)
4. ✅ **Nom** : `Stanford Events`
5. ✅ Cliquez **"Enregistrer l'application"**

### E. Copier la configuration

Vous verrez un code comme ceci :

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyB_VOTRE_CLE_ICI",
  authDomain: "votre-projet.firebaseapp.com",
  databaseURL: "https://votre-projet-default-rtdb.firebaseio.com",
  projectId: "votre-projet",
  storageBucket: "votre-projet.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

### F. Remplacer dans app.html

1. ✅ Ouvrez `app.html` avec un éditeur de texte
2. ✅ Cherchez `const firebaseConfig = {` (ligne ~1165)
3. ✅ Remplacez TOUT le bloc par votre configuration
4. ✅ **Sauvegardez** le fichier

### G. Configurer les règles de sécurité

1. ✅ Dans Firebase Console : **"Realtime Database"** → **"Règles"**
2. ✅ Remplacez tout par :

```json
{
  "rules": {
    "invites_session_1": {
      ".read": true,
      ".write": true
    },
    "invites_session_2": {
      ".read": true,
      ".write": true
    },
    "invites_session_3": {
      ".read": true,
      ".write": true
    },
    "invites_session_4": {
      ".read": true,
      ".write": true
    },
    "invites_session_5": {
      ".read": true,
      ".write": true
    },
    "sessions": {
      ".read": true,
      ".write": true
    },
    ".read": false,
    ".write": false
  }
}
```

3. ✅ Cliquez **"Publier"**

---

## 2️⃣ UPLOAD SUR GITHUB

### A. Créer un compte GitHub

1. ✅ Allez sur : **https://github.com**
2. ✅ Cliquez **"Sign up"**
3. ✅ Entrez votre email
4. ✅ Créez un mot de passe
5. ✅ Choisissez un nom d'utilisateur
6. ✅ Vérifiez votre email

### B. Créer un repository

1. ✅ Connectez-vous sur GitHub
2. ✅ Cliquez sur le **"+"** en haut à droite
3. ✅ Cliquez **"New repository"**
4. ✅ **Nom** : `stanford-events`
5. ✅ **Description** : `Gestion professionnelle des présences`
6. ✅ Cochez **"Public"**
7. ✅ Cochez **"Add a README file"**
8. ✅ Cliquez **"Create repository"**

### C. Uploader les fichiers

1. ✅ Dans votre repository, cliquez **"Add file"** → **"Upload files"**
2. ✅ Glissez-déposez ces 3 fichiers :
   - `index.html` (page de connexion)
   - `app.html` (application principale)
   - `README.md` (documentation)
3. ✅ En bas, écrivez : `Initial commit`
4. ✅ Cliquez **"Commit changes"**

### D. Activer GitHub Pages

1. ✅ Cliquez sur **"Settings"** (en haut)
2. ✅ Menu de gauche : **"Pages"**
3. ✅ **Source** : Sélectionnez `main`
4. ✅ **Folder** : Laissez `/ (root)`
5. ✅ Cliquez **"Save"**

### E. Récupérer votre URL

1. ✅ Attendez 2-3 minutes
2. ✅ Retournez dans **Settings → Pages**
3. ✅ Vous verrez : **"Your site is live at https://votre-nom.github.io/stanford-events/"**
4. ✅ **Copiez cette URL !**

### F. Tester l'application

1. ✅ Allez sur votre URL
2. ✅ Vous devriez voir la page de connexion
3. ✅ Connectez-vous avec : `admin` / `stanford2024`
4. ✅ Testez l'ajout d'un invité

---

## 3️⃣ SÉCURITÉ ET PERSONNALISATION

### A. Changer les mots de passe

1. ✅ Dans GitHub, cliquez sur `index.html`
2. ✅ Cliquez sur l'icône **✏️** (Edit)
3. ✅ Trouvez la section (ligne ~63) :

```javascript
const VALID_USERS = {
    'admin': 'stanford2024',
    'hotesse': 'accueil123'
};
```

4. ✅ Changez les mots de passe :

```javascript
const VALID_USERS = {
    'admin': 'MON_NOUVEAU_MDP_SECURISE',
    'hotesse': 'MDP_HOTESSE_2024'
};
```

5. ✅ Cliquez **"Commit changes"**
6. ✅ Attendez 1-2 minutes pour la mise à jour

### B. Ajouter des utilisateurs

```javascript
const VALID_USERS = {
    'admin': 'admin_secure_2024',
    'hotesse': 'hotesse_123',
    'manager': 'manager_mdp',
    'accueil1': 'accueil1_pass',
    'accueil2': 'accueil2_pass'
};
```

### C. Personnaliser l'application

Dans `app.html`, vous pouvez changer :

**Logo** (ligne ~906) :
```html
<div class="logo-circle" id="logoCircle">S</div>
```

**Couleurs** (lignes 26-34) :
```css
--color-primary: #0A1828;    /* Bleu foncé */
--color-secondary: #178582;  /* Vert-bleu */
--color-accent: #BFA181;     /* Beige doré */
```

### D. Sécurité Firebase avancée

Pour une vraie sécurité, ajoutez des règles par utilisateur :

1. ✅ Activez **Firebase Authentication**
2. ✅ Dans **Realtime Database → Règles** :

```json
{
  "rules": {
    "invites_session_$session": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "sessions": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    ".read": false,
    ".write": false
  }
}
```

---

## ✅ CHECKLIST FINALE

- [ ] Firebase configuré et clés remplacées dans `app.html`
- [ ] Règles Firebase publiées
- [ ] Repository GitHub créé
- [ ] Fichiers uploadés sur GitHub
- [ ] GitHub Pages activé
- [ ] URL de l'application copiée
- [ ] Connexion testée
- [ ] Mots de passe changés
- [ ] Application partagée avec l'équipe

---

## 🎉 FÉLICITATIONS !

Votre application est maintenant :
- ✅ **En ligne** et accessible partout
- ✅ **Synchronisée** sur Firebase
- ✅ **Sécurisée** avec mot de passe
- ✅ **Centralisée** sur GitHub

**Partagez simplement l'URL avec votre équipe !**

---

## 📞 BESOIN D'AIDE ?

**Erreurs communes :**

1. **"Déconnecté" reste rouge**
   - Vérifiez que vous avez bien remplacé la config Firebase
   - Vérifiez les règles de sécurité Firebase

2. **"Page not found" sur GitHub Pages**
   - Attendez 5 minutes après l'activation
   - Vérifiez que le fichier s'appelle bien `index.html`

3. **"Mot de passe incorrect"**
   - Vérifiez que vous avez sauvegardé après modification
   - Videz le cache du navigateur (Ctrl + F5)

**Besoin d'aide ?**
Ouvrez une Issue sur GitHub avec une capture d'écran !

---

**Bonne utilisation ! 🚀**
