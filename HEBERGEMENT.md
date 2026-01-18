# Guide d'Hébergement Gratuit - Landing Page B2B

Votre site est maintenant prêt ! Voici 3 solutions **gratuites** et **simples** pour le mettre en ligne.

---

## 🚀 Option 1 : Vercel (RECOMMANDÉ - Le plus simple)

**Avantages** : Gratuit, HTTPS automatique, déploiement en 2 minutes, domaine gratuit

### Étapes :

1. **Créer un compte**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "Sign Up" (Gratuit)
   - Connectez-vous avec GitHub, GitLab ou email

2. **Déployer votre site**
   - Cliquez sur "Add New Project"
   - Sélectionnez "Import Git Repository" OU glissez-déposez votre dossier
   - Si vous n'avez pas Git : utilisez l'option "Deploy from Folder"
   - Vercel va automatiquement détecter votre site HTML

3. **Configuration**
   - Aucune configuration nécessaire !
   - Cliquez sur "Deploy"
   - Attendez 30 secondes

4. **Résultat**
   - Votre site sera accessible sur : `votre-projet.vercel.app`
   - HTTPS activé automatiquement
   - Vous pouvez ajouter un domaine personnalisé gratuitement

**✅ Idéal pour** : Déploiement ultra-rapide, mise à jour facile

---

## 📦 Option 2 : Netlify

**Avantages** : Gratuit, glisser-déposer, formulaires intégrés, HTTPS

### Étapes :

1. **Créer un compte**
   - Allez sur [netlify.com](https://netlify.com)
   - Cliquez sur "Sign Up" (Gratuit)

2. **Déployer par glisser-déposer**
   - Glissez votre dossier complet (contenant `index.html`, `style.css`, `script.js`)
   - Déposez-le dans la zone "Drop your site here"
   - C'est tout ! Netlify déploie automatiquement

3. **Configuration optionnelle**
   - Netlify gère les formulaires HTML automatiquement
   - Vous recevrez les soumissions par email (option gratuite)

4. **Résultat**
   - URL : `votre-site.netlify.app`
   - HTTPS inclus
   - Domaine personnalisé possible

**✅ Idéal pour** : Gestion de formulaires intégrée

---

## 🐙 Option 3 : GitHub Pages

**Avantages** : Gratuit, hébergement illimité, intégration Git

### Étapes :

1. **Créer un compte GitHub**
   - Allez sur [github.com](https://github.com)
   - Créez un compte gratuit

2. **Créer un repository**
   - Cliquez sur "New Repository"
   - Nom : `landing-page-b2b` (ou autre)
   - Cochez "Public"
   - Cliquez "Create"

3. **Uploader vos fichiers**
   - Cliquez sur "uploading an existing file"
   - Glissez `index.html`, `style.css`, `script.js`
   - Cliquez "Commit changes"

4. **Activer GitHub Pages**
   - Allez dans Settings > Pages
   - Source : sélectionnez "main" branch
   - Cliquez "Save"

5. **Résultat**
   - URL : `votre-username.github.io/landing-page-b2b`
   - Délai : 2-5 minutes pour activation
   - HTTPS inclus

**✅ Idéal pour** : Si vous voulez apprendre Git et versionner votre code

---

## ⚙️ Configuration Importante

### 1. Modifier le numéro WhatsApp

Dans `script.js`, **ligne 2**, remplacez :
```javascript
const whatsappNumber = '33612345678';
```

Par votre numéro au format international :
- Format : `33` + numéro sans le `0`
- Exemple : `06 12 34 56 78` → `33612345678`

### 2. Tester localement avant déploiement

Ouvrez simplement `index.html` dans votre navigateur pour voir le site.

---

## 📊 Comparatif Rapide

| Plateforme | Facilité | Vitesse | Formulaires | Domaine gratuit |
|------------|----------|---------|-------------|-----------------|
| **Vercel** | ⭐⭐⭐⭐⭐ | ⚡ Ultra-rapide | Via WhatsApp | ✅ Oui |
| **Netlify** | ⭐⭐⭐⭐⭐ | ⚡ Rapide | ✅ Intégrés | ✅ Oui |
| **GitHub Pages** | ⭐⭐⭐⭐ | ⚡ Rapide | Via WhatsApp | ✅ Oui |

---

## 🎯 Recommandation Finale

**Pour votre cas (landing page B2B simple)** : 

→ **Vercel** = Solution la plus rapide et professionnelle

**Si vous voulez gérer les formulaires par email** :

→ **Netlify** = Formulaires intégrés gratuitement

---

## 🔥 Bonus : Ajouter un Domaine Personnalisé

Toutes les plateformes permettent d'ajouter un domaine gratuit (ex: `accessoires-pro.com`).

**Où acheter un domaine** :
- [Namecheap](https://namecheap.com) (~10€/an)
- [OVH](https://ovh.com) (~8€/an)
- [Google Domains](https://domains.google) (~12€/an)

**Configuration** : Suivez la documentation de chaque plateforme (très simple).

---

## 📞 Support

Si vous rencontrez un problème :
1. Vérifiez que tous les fichiers (`index.html`, `style.css`, `script.js`) sont bien uploadés
2. Consultez la console du navigateur (F12) pour voir les erreurs
3. Assurez-vous d'avoir modifié le numéro WhatsApp

**Votre site est maintenant prêt à générer des leads B2B !** 🚀
