# Des colonnes Excel aux champs d’un bulletin

Ce dépôt rassemble la partie serveur de l’atelier sur les bulletins d’essai. Une commande Symfony lit un classeur Excel et prépare les choix du formulaire.

## Ce que j’ai appris

J’ai appris à transformer les en-têtes en champs et à rattacher chaque option au bon champ, même quand deux colonnes contiennent le même libellé.

## Lire le code

La [commande d’import](src/Command/ImportExcelCommand.php) appelle [ExcelImporterService](src/Service/ExcelImporterService.php). Le service lit la première ligne de la feuille active, puis ignore les cellules vides. [FieldProvider](src/State/FieldProvider.php) transforme les entités Doctrine en ressources API Platform.

Le [classeur fictif](public/Import/import_file.xlsx) contient quatre colonnes et trois choix par colonne. Dans une base vide, l’import doit créer quatre champs et douze options. Le répertoire `public/` est accessible depuis le navigateur. Conserver les fichiers réels ailleurs.

## Essai local du serveur seul

Prérequis · Docker Compose et Make. Copier `.env.example` dans `.env` et remplir `APP_SECRET` et `POSTGRES_PASSWORD` avec deux valeurs hexadécimales aléatoires distinctes. Partir d’une base de développement vide.

```sh
make install
docker compose exec php php bin/console doctrine:migrations:migrate
docker compose exec php php bin/console app:import-excel public/Import/import_file.xlsx
```

Consulter les [champs importés](http://localhost:8075/api/fields.jsonld). Sur ce serveur sans interface de connexion, seules les lectures des champs et de leurs options sont ouvertes. Les utilisateurs et les bulletins restent protégés. Le Makefile propose également `make phpunit`, `make coverage` et `make phpstan`.

Projet réalisé dans le cadre du Workshop Client de MyDigitalSchool. Tous droits réservés.
