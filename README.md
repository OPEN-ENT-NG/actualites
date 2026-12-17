# À propos de l'application Actualités

* Licence : AGPLv3
* Développeur principal : Edifice
* Développeurs historiques : Atos, CGI
* Financeur(s) : 
	* Edifice
	* Région Hauts-de-France
	* Département de l'Essonne
	* Région Nouvelle-Aquitaine
	* Département de la Seine-et-Marne
* Description : cette appplication permet de créer et diffuser des actualités, organisées en fils d'actualités. Un widget permet de visualiser les dernières actualités publiées depuis le fil de nouveauté de la solution.

# Documentation technique

## Construction

<pre>
		./build.sh
</pre>

## Déployer dans ent-core

## Configuration

Dans le fichier `/actualites/backend/deployment/actualites/conf.json.template` :

Déclarer l'application dans la liste :

<pre>
    {
      "name": "net.atos~actualites~${actualitesVersion}",
      "config": {
        "main" : "net.atos.entng.actualites.Actualites",
        "port" : 8022,
		"sql" : true,
        "mongodb" : true,
        "app-name" : "Actualites",
        "app-address" : "/actualites",
        "app-icon" : "actualites-large",
        "app-type" : "END_USER",
        "host": "${host}",
        "ssl" : $ssl,
        "auto-redeploy": false,
        "userbook-host": "${host}",
        "integration-mode" : "HTTP",
        "app-registry.port" : 8012,
        "mode" : "${mode}",
        "entcore.port" : 8009
      }
    }
</pre>

Il n'y a plus de route à déclarer : dans le springboard, Traefik envoie `/actualites` au module, que vertx-service-launcher enregistre automatiquement (préfixe tiré de `path-prefix`, ou à défaut du nom de la classe `main` en minuscules).

Le widget `last-infos-widget` n'a plus à être déclaré dans la liste des widgets : au démarrage, le module enregistre automatiquement chaque dossier de `public/widgets/` (`StartupUtils.loadWidgets` de web-utils), ici `backend/src/main/resources/public/widgets/last-infos-widget/` (html, js et i18n).

# Présentation du module

## Fonctionnalités

Actualités est une application de création, de publication et de consultation d'actualités.
Les actualités sont organisées en fils d'actualités (ou Catégories).
Les actualités sont soumises à un workflow simple de publication.
Elles ont donc un état ("Brouillon", "En attende de validation", "Publiée") qui conditionne leur visibilité finale dans le fil.
Des dates de publication et d'expiration peuvent de plus être définies.
Des permissions sur les différentes actions possibles sur les fils d'actualités, dont la publication, sont configurées dans ces fils (via des partages Ent-core).
Le droit de lecture/commentaire, correspondant à qui peut consulter/commenter les actualités est également configuré de cette manière.
Les actualités mettent en œuvre un comportement de recherche sur le titre et le contenu de celles-ci.

## Modèle de persistance

Les données du module sont stockées dans une base PostgreSQL, dans le schéma `actualites`.
Les scripts sql se trouvent dans le dossier "src/main/resources/sql".

3 tables représentent le modèle relationnel applicatif :

- `thread` : Fil d'actualités
- `info` : Actualité
- `comment` : Commentaire d'actulités

Une `info` appartient à un `thread` et un `thread` peut avoir plusieurs objects `info`.
Un `comment` appartient à une `info` et une `info` peut avoir plusieurs objects `comment`.

Les tables `thread` et `info` sont liées à des tables de partage pour implémenter le fonctionnement du framework Ent-core

- `thread_shares`
- `info_shares`

## Modèle serveur

Le module serveur utilise 4 contrôleurs de déclaration :

- `DisplayController` : Point d'entrée à l'application
- `ThreadController` : Routage des vues, sécurité globale et déclaration des APIs de manipulation des fils d'actualités (Thread)
- `InfoController` : Routage des vues, sécurité globale et déclaration des APIs de manipulation des actualités (Info)
- `CommentController` : Routage des vues, sécurité globale et déclaration des APIs de manipulation des commentaires (Comment)
  Et 2 filters :
- `ThreadFilter` : sécurité d'accès aux Fils d'actualités (Thread)
- `InfoFilter` : sécurité d'accès aux actualités (Info)

Les contrôleurs étendent les classes du framework Ent-core exploitant les CrudServices de base.
Pour manipulations spécifiques, des classes de Service sont utilisées :

- `ThreadService` : concernant les fils d'actualités
- `InfoService` : concernant les Actualités

Le module serveur met en œuvre deux évènements issus du framework Ent-core :

- `ActualitesRepositoryEvents` : Logique de changement d'année scolaire
- `ActualitesSearchingEvents` : Logique de recherche

Des jsonschemas permettent de vérifier les données reçues par le serveur, ils se trouvent dans le dossier "src/main/resources/jsonschema".
