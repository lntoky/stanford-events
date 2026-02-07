# 📋 Stanford Event Manager

Application web professionnelle de gestion de présences pour événements avec synchronisation Firebase en temps réel.

## 🌐 Accès à l'application

**URL de l'application :** [Votre URL GitHub Pages ici]

### 🔐 Connexion

**Identifiants par défaut :**
- **Administrateur :** `admin` / `stanford2024`
- **Hôtesse :** `hotesse` / `accueil123`

⚠️ **IMPORTANT :** Changez ces identifiants après la première connexion !

## ✨ Fonctionnalités

- ✅ Gestion multi-sessions (plusieurs événements)
- ✅ Synchronisation en temps réel via Firebase
- ✅ Import/Export CSV
- ✅ Statistiques et graphiques en direct
- ✅ Impression de badges
- ✅ Interface responsive (mobile/tablette/desktop)
- ✅ Recherche rapide d'invités
- ✅ Authentification par mot de passe

## 🚀 Installation

### Option 1 : Utiliser directement (recommandé)

Accédez simplement à l'URL GitHub Pages ci-dessus !

### Option 2 : Héberger localement

1. Téléchargez tous les fichiers
2. Ouvrez `index.html` dans votre navigateur
3. Connectez-vous avec les identifiants par défaut

## 🔧 Configuration Firebase

### Étapes :

1. Créez un compte sur [Firebase Console](https://console.firebase.google.com)
2. Créez un nouveau projet
3. Activez **Realtime Database**
4. Copiez la configuration Firebase
5. Dans `app.html`, remplacez la section `firebaseConfig` par vos propres clés

### Règles de sécurité Firebase

Dans la console Firebase, allez dans **Realtime Database > Règles** et collez :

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
    "sessions": {
      ".read": true,
      ".write": true
    },
    ".read": false,
    ".write": false
  }
}
```

## 🔐 Sécurité

### Changer les mots de passe

1. Ouvrez le fichier `index.html`
2. Trouvez la section `VALID_USERS`
3. Modifiez les mots de passe :

```javascript
const VALID_USERS = {
    'admin': 'VOTRE_NOUVEAU_MOT_DE_PASSE',
    'hotesse': 'AUTRE_MOT_DE_PASSE'
};
```

### Ajouter des utilisateurs

Ajoutez simplement une nouvelle ligne :

```javascript
const VALID_USERS = {
    'admin': 'stanford2024',
    'hotesse': 'accueil123',
    'manager': 'manager2024'  // Nouvel utilisateur
};
```

## 📱 Utilisation

### Créer une session

1. Connectez-vous
2. Cliquez sur "➕ Nouvelle session"
3. Entrez le nom, la date et la description
4. Cliquez "Créer"

### Importer des invités

1. Préparez un fichier CSV avec les colonnes :
   - Civilité;Nom;Fonction;Entreprise;Email
2. Allez dans "Liste des invités"
3. Cliquez "📁 Importer CSV"
4. Sélectionnez votre fichier

### Marquer une présence

1. Recherchez l'invité
2. Cliquez sur "👤 Marquer"
3. L'heure d'arrivée est automatiquement enregistrée

### Exporter les données

1. Cliquez sur "📥 Exporter présences"
2. Un fichier CSV sera téléchargé avec toutes les données

## 🌍 Accès multi-machines

Grâce à Firebase, toutes les machines connectées à l'application voient les mêmes données en temps réel !

**Exemple :** 
- Machine 1 (Paris) ajoute un invité
- Machine 2 (Madagascar) le voit instantanément
- Machine 3 (mobile) peut le marquer présent

## 📞 Support

Pour toute question ou problème :
- Ouvrez une **Issue** sur GitHub
- Ou contactez l'administrateur

## 📄 Licence

© 2024 Stanford Events Manager. Tous droits réservés.

---

**Version :** 2.0  
**Dernière mise à jour :** Février 2024
