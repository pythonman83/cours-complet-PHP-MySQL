# 🌿 GreenCart - Cours Complet PHP/MySQL

![GreenCart Logo](images/favicon.png)

## 📋 Description

**GreenCart** est un cours complet et interactif PHP/MySQL destiné aux débutants, 
présenté sous forme de page web didactique. 
Ce projet éducatif vous guide pas à pas dans la création d'une application de gestion de stock pour supermarché, 
de zéro jusqu'à l'application complète.

Le cours combine théorie et pratique en détaillant chaque fichier PHP, chaque requête SQL 
et chaque concept fondamental du développement web moderne.

## ✨ Fonctionnalités du Cours

### 📚 Contenu Pédagogique
- **Introduction complète** au développement PHP/MySQL
- **Guide d'installation** détaillé de XAMPP
- **Création de base de données** MySQL avec exemples
- **Structure de projet** professionnelle expliquée
- **Code commenté ligne par ligne** pour chaque fichier PHP
- **Guide d'utilisation** pratique de l'application
- **Conseils de déploiement** sur hébergement gratuit

### 🎨 Interface Interactive
- Design moderne avec **thème vert GreenCart**
- **Navigation sticky** pour accès rapide aux sections
- **Table des matières** interactive
- **Bouton de copie** intelligente pour les blocs de code
- **Horloge en temps réel** dans l'en-tête
- **Export PDF** avec mise en page optimisée
- **Animations fluides** et éléments flottants thématiques
- **Responsive design** pour tous les écrans

### 💻 Concepts Techniques Abordés
- Connexion MySQL via **PDO** (PHP Data Objects)
- **Authentification** avec sessions PHP
- **Sécurité** : mots de passe hashés, tokens CSRF
- **Architecture POO** : classes Auth et Product
- **Opérations CRUD** complètes
- **Design patterns** : Singleton pour la base de données
- **Export de données** en CSV
- **Gestion d'erreurs** et logging

## 🛠️ Technologies Utilisées

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Animations, gradients, glassmorphism
- **JavaScript (Vanilla)** - Interactivité, copie de code, export PDF
- **html2pdf.js** - Génération de PDF côté client

### Backend (Enseigné)
- **PHP 8.x** - Langage côté serveur
- **MySQL/MariaDB** - Base de données relationnelle
- **PDO** - Interface d'accès aux bases de données

### Outils
- **XAMPP** - Environnement de développement local
- **phpMyAdmin** - Gestion de base de données

## 📦 Installation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Edge, Safari)
- XAMPP (pour tester l'application enseignée)

### Étapes d'Installation

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/greencart-cours.git
cd greencart-cours
```

2. **Ouvrir le cours**
   - Ouvrez simplement `index.html` dans votre navigateur
   - Aucun serveur web n'est nécessaire pour consulter le cours

3. **Pour tester l'application enseignée** (optionnel)
   - Installez XAMPP depuis [apachefriends.org](https://www.apachefriends.org)
   - Placez les fichiers PHP du projet dans `C:\xampp\htdocs\stock-gestion\`
   - Démarrez Apache et MySQL via le panneau XAMPP
   - Importez `sql/create_database.sql` dans phpMyAdmin
   - Accédez à `http://localhost/stock-gestion/`

## 🚀 Utilisation

### Consultation du Cours

1. **Navigation**
   - Utilisez la barre de navigation sticky en haut
   - Cliquez sur les sections dans la table des matières
   - Utilisez le bouton "Retour haut" pour revenir en début de page

2. **Copie du Code**
   - Survolez un bloc de code
   - Cliquez sur le badge "CODE 📋" en haut à droite
   - Le code est copié dans votre presse-papiers

3. **Export PDF**
   - Cliquez sur le bouton "📄 Télécharger PDF" dans l'en-tête
   - Le PDF sera généré avec un fond vert thématique
   - Patientez quelques secondes pendant la génération

### Identifiants de Démonstration

Pour l'application enseignée dans le cours :

**Utilisateur standard :**
- Username : `polo`
- Password : `bismuth`

**Administrateur :**
- Username : `admin`
- Password : `admin123`

⚠️ **Important :** Changez ces identifiants en production !

## 📁 Structure du Projet

```
GreenCart/
├── index.html                  # Page principale du cours
├── README.md                   # Ce fichier
│
├── css/
│   └── styles.css             # Styles thème GreenCart
│
├── js/
│   └── script.js              # Scripts interactifs
│
├── images/
│   └── favicon.png            # Logo GreenCart
│
├── config/
│   └── database.php           # Configuration BDD (enseigné)
│
├── classes/
│   ├── Auth.php               # Classe d'authentification (enseigné)
│   └── Product.php            # Classe de gestion produits (enseigné)
│
├── api/
│   ├── add_product.php        # Endpoint ajout produit (enseigné)
│   ├── get_products.php       # Endpoint récupération (enseigné)
│   ├── update_stock.php       # Endpoint mise à jour (enseigné)
│   └── delete_product.php     # Endpoint suppression (enseigné)
│
├── sql/
│   └── create_database.sql    # Script de création BDD
│
├── login.php                  # Page de connexion (enseigné)
├── logout.php                 # Déconnexion (enseigné)
├── admin.php                  # Panel admin (enseigné)
├── security.php               # Gestion sécurité (enseigné)
└── test_installation.php      # Test diagnostic (enseigné)
```

## 🎯 Objectifs Pédagogiques

À la fin de ce cours, vous serez capable de :

- ✅ Installer et configurer un environnement PHP/MySQL
- ✅ Créer une base de données relationnelle
- ✅ Développer une application web CRUD complète
- ✅ Implémenter un système d'authentification sécurisé
- ✅ Utiliser PDO pour interagir avec MySQL
- ✅ Structurer du code en classes PHP (POO)
- ✅ Gérer les sessions PHP
- ✅ Appliquer les bonnes pratiques de sécurité
- ✅ Déployer une application sur un hébergement

## 🎨 Fonctionnalités Visuelles

### Design & Animations
- **Thème GreenCart** : Palette de verts avec dégradés
- **Glassmorphism** : Effets de transparence et flou
- **Animations fluides** : Transitions, hover effects, pulse
- **Éléments flottants** : Icônes de produits animées
- **Scrollbar personnalisée** : Style cohérent avec le thème
- **Responsive** : Adapté mobile, tablette et desktop

### Accessibilité
- **Navigation clavier** complète
- **Focus visible** sur tous les éléments interactifs
- **ARIA labels** pour les boutons
- **Contraste élevé** pour la lisibilité
- **Texte scalable** sans perte de mise en page

## 🔧 Personnalisation

### Modifier les Couleurs

Dans `css/styles.css`, ajustez les variables de couleur :

```css
/* Couleur principale */
--primary-color: #00c853;
--secondary-color: #2e7d32;
--accent-color: #a5d6a7;
```

### Ajouter des Sections

1. Ajoutez une section dans `index.html`
2. Créez un lien dans la navigation
3. Ajoutez l'entrée dans la table des matières

## 📖 Évolutions Possibles

- [ ] Mode sombre/clair toggle
- [ ] Recherche dans le contenu
- [ ] Quiz interactifs par section
- [ ] Exercices pratiques intégrés
- [ ] Vidéos tutorielles embarquées
- [ ] Forum de discussion
- [ ] Progression sauvegardée
- [ ] Certificat de fin de cours

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/amelioration`)
3. Committez vos changements (`git commit -m 'Ajout fonctionnalité'`)
4. Poussez vers la branche (`git push origin feature/amelioration`)
5. Ouvrez une Pull Request

### Guidelines

- Respectez le style de code existant
- Commentez le code en français
- Testez sur différents navigateurs
- Mettez à jour la documentation

## 🐛 Problèmes Connus

- L'export PDF peut être lent sur de très vieux navigateurs
- Certaines animations peuvent ne pas fonctionner sur IE11
- La génération PDF nécessite JavaScript activé

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Polo**
- Créateur du cours et de l'application GreenCart
- Contact : [polo@gmail.com](mailto:polo@gmail.com)

## 🙏 Remerciements

- **Apache Friends** pour XAMPP
- **html2pdf.js** pour la génération PDF
- **Google Fonts** pour la police Inter
- **La communauté PHP** pour la documentation

## 📚 Ressources Supplémentaires

### Documentation Officielle
- [PHP Manual](https://www.php.net/manual/fr/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [PDO PHP](https://www.php.net/manual/fr/book.pdo.php)

### Outils Utiles
- [html2pdf.js](https://www.nutrient.io/blog/how-to-convert-html-to-pdf-using-html2pdf/)
- [Sejda HTML to PDF](https://www.sejda.com/html-to-pdf)
- [Outils Web - Tooltips CSS](https://outils-web.fr/des-tooltips-info-bulles-en-css3-3-methodes-simples/)

### Hébergement Gratuit Recommandé
- [000Webhost](https://www.000webhost.com/)
- [InfinityFree](https://infinityfree.net/)
- [Hostinger Free](https://www.hostinger.fr/)

## 🌟 Soutenez le Projet

Si ce cours vous a été utile :
- ⭐ Donnez une étoile sur GitHub
- 🔗 Partagez avec vos amis développeurs
- 💬 Laissez vos commentaires et suggestions
- 🐛 Signalez les bugs que vous trouvez

---

<div align="center">

**Bon développement PHP/MySQL ! 🚀**

*De zéro à l'application complète*

[⬆ Retour en haut](#-greencart---cours-complet-phpmysql)

</div>