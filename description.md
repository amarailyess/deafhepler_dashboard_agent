# Cahier des charges – Dashboard Web de gestion de contenu
## Description fonctionnel
Permettre aux personnes en situation de handicap, et en particulier aux personnes sourdes, d’accéder aux informations liées aux services sociaux de manière simplifiée et complète, à travers des textes, des enregistrements audio et la langue des signes.
Un application écrit en langue arabe visant à aider les personnes sourdes à comprendre les termes et les services sociaux.

## Composantes du contenu
### Langue des signes :
Vidéos éducatives expliquant les concepts et les termes essentiels en langue des signes, destinées spécifiquement aux personnes sourdes.
### Textes :
Présentation du contenu sous forme écrite, avec un langage simplifié, favorisant la compréhension et adapté à différents niveaux de lecture et de connaissances.
### Audio :
Enregistrements sonores accompagnant le contenu, permettant aux personnes malentendantes ou aux accompagnants entendants de mieux comprendre la matière.
### Simplification de l’information :
Le contenu repose sur la vulgarisation des notions complexes, notamment dans le domaine des services sociaux, afin de les rendre accessibles à tous, indépendamment du niveau d’éducation ou du type de handicap.

## Principaux éléments:
L’application se compose de deux éléments principaux :
### Les services sociaux
Chaque service social est présenté sous forme de vidéo en langue des signes, afin d’expliquer son contenu et la manière dont une personne sourde peut en bénéficier.
un service est caracterisé par :
- id: id du service dans la BD,
- label: nom du service,
- description: description du service(optionnel),
- image descriptif: une image qui peut definir le service,
- video: video cré en langue du signe qui represente le service ,
- created_at: date de création,
- cteated_by: qui fait la création du service (l'utilisateur),
- update_at: date mise à jour,
- updated_by: qui fait la MAJ,
- staus: status du service (0 ou 1)
### Les terminologies sociales
Il s’agit d’un ensemble de termes utilisés dans la vie quotidienne de la personne sourde. Chaque terme est présenté avec une explication simple et accessible, accompagnée d’une image ou d’une série d’images en langue des signes.
Exemple : le terme « Ministère des Affaires Sociales ».
Une terme est caracterisée par:
- id: id du service dans la BD,
- label: nom du terme,
- description: description du terme,
- images_directory: le nom du dossier ou le chemin du repertoire qui contient les images du terme ,
- created_at: date de création,
- cteated_by: qui fait la création du terme (l'utilisateur),
- update_at: date mise à jour,
- updated_by: qui fait la MAJ,
- staus: status du terme (0 ou 1)

## Description technique: 
1. Objectif du projet
Mettre en place un dashboard web sécurisé permettant aux administrateurs et aux gestionnaires de contenu d’alimenter, de mettre à jour et de suivre les vidéos, images et définitions utilisés dans l’application mobile pour les personnes sourdes.
2. Utilisateurs cibles du dashboard
* Administrateur : gère les utilisateurs du dashboard, leurs rôles et permissions.
* Gestionnaire de contenu : ajoute, modifie et supprime les services sociaux et les terminologies.
* Modérateur (optionnel) : vérifie la qualité et la conformité des contenus avant leur publication.

3. Fonctionnalités principales
3.1 Gestion des services sociaux
Créer un service social avec :
- Titre en arabe
- Description simplifiée en texte
- Vidéo en langue des signes (upload)
- image associé (optionnel)
Modifier/Supprimer un service existant
Organiser les services par catégories (santé, logement, aides financières, etc.)

3.2 Gestion des terminologies sociales
Ajouter un terme avec :
- Titre en arabe
- Définition simple (texte)
- Images explicatives (upload)
- Vidéo en langue des signes (upload)
Modifier/Supprimer un terme
Classement alphabétique et par catégories

3.3 Recherche et filtrage
- Recherche par mot-clé (titre ou description)
- Filtrage par catégorie

3.4 Gestion des utilisateurs
- Création de comptes avec rôles (Admin, Gestionnaire, Modérateur)
- Gestion des permissions
- Historique d’activité (qui a ajouté ou modifié un contenu)

3.5 Statistiques et monitoring

- Nombre de services ajoutés / modifiés
- Nombre de terminologies ajoutées / modifiées
- Suivi des connexions des utilisateurs du dashboard
- Export CSV/PDF des données

4. Aspects techniques
4.1 Architecture
### Backend :
- Framework recommandé : Spring Boot (Java) ou Node.js (Express)
- Base de données : MySQL
- API REST/GraphQL pour communication avec l’application mobile
- Authentification JWT ou OAuth2

### Frontend (Dashboard Web) :
- Framework recommandé : React.js ou Angular
- UI : TailwindCSS / Material UI pour design responsive et accessible
- Intégration avec l’API backend
- Stockage fichiers multimédias : Vidéos et images stockées sur Google Cloud Storage (GCP) ou AWS S3
- CDN pour diffusion rapide des vidéos

4.2 Sécurité
- Authentification forte (mot de passe chiffré, éventuellement 2FA)
- Gestion des rôles et permissions (RBAC)
- Journalisation des actions (logs d’administration)
- Sécurisation des API avec HTTPS + tokens JWT
- Sauvegardes régulières de la base de données et des fichiers

4.3 Scalabilité & Performance
- Microservices (optionnel si projet évolutif)
- Mise en cache des contenus statiques (Cloud CDN)
- Architecture scalable (Docker + Kubernetes pour déploiement cloud si besoin)

4.4 Accessibilité
- Interface web conforme aux standards WCAG pour être utilisable par des personnes ayant différents handicaps
- Tableau de bord multilingue (arabe/français/anglais)

5. Livrables attendus
- Dashboard web fonctionnel (responsive)
- API documentée (Swagger ou Postman Collection)
- Guide utilisateur pour administrateurs et gestionnaires de contenu
- Guide technique (installation, déploiement, sécurité, sauvegardes)

### Recommandation:
le projet contient presque de 10 services et environ 60 termes.
choisir le bon technologie pour heberger sur l'hebergeur gratuit: infinityfree

