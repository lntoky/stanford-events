# Stanford Event Manager - Documentation

## 📁 Structure du projet

```
stanford-event-manager/
│
├── index.html              # Page de connexion (login)
├── app.html                # Application principale
│
├── css/
│   ├── login.css          # Styles de la page de connexion
│   └── app.css            # Styles de l'application principale
│
└── js/
    ├── login.js           # Logique de connexion
    └── app.js             # Logique de l'application (Firebase, invités, etc.)
```

## 🚀 Installation

1. **Téléchargez tous les fichiers** et respectez la structure ci-dessus
2. **Ouvrez `index.html`** dans votre navigateur
3. **Connectez-vous** avec les identifiants par défaut :
   - Utilisateur : `admin`
   - Mot de passe : `stanford2024`

## 🔥 Configuration Firebase

L'application utilise Firebase Realtime Database pour la **synchronisation automatique multi-machines**.

### Configuration actuelle :
- **Database URL** : `https://eventmada-e1ba0-default-rtdb.europe-west1.firebasedatabase.app`
- La synchronisation se fait **automatiquement toutes les 30 secondes**
- Les données sont également **sauvegardées localement** (localStorage) comme backup

### Pour changer la configuration Firebase :
Modifiez l'objet `firebaseConfig` dans le fichier `js/app.js` :

```javascript
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "VOTRE_AUTH_DOMAIN",
  databaseURL: "VOTRE_DATABASE_URL",
  projectId: "VOTRE_PROJECT_ID",
  storageBucket: "VOTRE_STORAGE_BUCKET",
  messagingSenderId: "VOTRE_MESSAGING_SENDER_ID",
  appId: "VOTRE_APP_ID"
};
```

## 📋 Fonctionnalités

### ✅ Gestion des invités
- Ajout manuel d'invités
- Import CSV (format : Civilité, Nom, Fonction, Entreprise, Email)
- Modification et suppression d'invités
- Marquage présence/absence avec horodatage
- Recherche en temps réel

### 📊 Tableaux de bord
- Statistiques en temps réel
- Graphiques de présence (Chart.js)
- Suivi des arrivées par heure

### 📅 Gestion multi-sessions
- Créer plusieurs sessions d'événements
- Basculer entre les sessions
- Données isolées par session

### 📥 Export/Import
- Export CSV des présences
- Import CSV de listes d'invités
- Impression de badges

### 🔄 Synchronisation
- **Automatique** via Firebase
- **Temps réel** entre plusieurs machines
- **Backup local** (fonctionne hors ligne)

## 🔐 Sécurité

### Identifiants par défaut
Pour des raisons de sécurité, modifiez les identifiants dans `js/login.js` :

```javascript
const VALID_USERS = {
    'admin': 'stanford2024',
    'hotesse': 'accueil123'
};
```

### Recommandations :
1. Changez les mots de passe par défaut
2. Sécurisez vos règles Firebase
3. N'exposez jamais votre configuration Firebase publiquement

## 🎨 Personnalisation

### Changer le logo
Allez dans **Paramètres** > **Logo (URL de l'image)**

### Changer la couleur
Allez dans **Paramètres** > **Couleur principale**

### Modifier les styles
Éditez le fichier `css/app.css` pour personnaliser l'apparence

## 📱 Responsive

L'application est **entièrement responsive** et fonctionne sur :
- 🖥️ Desktop
- 💻 Tablettes
- 📱 Smartphones

## 🛠️ Technologies utilisées

- **HTML5** - Structure
- **CSS3** - Design moderne avec variables CSS
- **JavaScript (Vanilla)** - Logique applicative
- **Firebase Realtime Database** - Synchronisation temps réel
- **Chart.js** - Graphiques et statistiques

## ⚠️ Important

- La **synchronisation Firebase** est essentielle pour le multi-machines
- Les données sont **sauvegardées localement** même sans connexion
- Le fichier `js/app.js` contient **toute la logique critique** - ne le modifiez pas sans précaution
- La **structure des fichiers doit être respectée** pour le bon fonctionnement

## 🐛 Dépannage

### L'application ne se synchronise pas
1. Vérifiez votre connexion Internet
2. Vérifiez que Firebase est bien configuré
3. Consultez la console du navigateur (F12) pour voir les erreurs

### Les données ne se chargent pas
1. Vérifiez le localStorage du navigateur
2. Essayez de réinitialiser les données (bouton "Réinitialiser")
3. Rechargez la page (F5)

### Impossible de se connecter
1. Vérifiez les identifiants dans `js/login.js`
2. Videz le cache du navigateur
3. Essayez en navigation privée

## 📞 Support

Pour toute question ou problème, vérifiez :
1. La console du navigateur (F12)
2. Les logs Firebase
3. La structure des fichiers

---

**Version** : 2.0  
**Date** : 2025  
**Développé avec ❤️ pour Stanford Events**
