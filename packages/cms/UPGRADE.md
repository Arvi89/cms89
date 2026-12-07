# Upgrading CMS89

## From the CMS89 application to the cms89/cms bundle (0.1.0)

Before 0.1.0, CMS89 was a Symfony application with its code in `App\`. It is now the `cms89/cms` bundle with the namespace `Cms89\Cms\`. Content, settings and uploads keep working, but the app around them changes.

1. Rebuild the app as in the [installation guide](README.md): require `cms89/cms` and your plugins, import the routes, and use the new `security.yaml`. Keep your `.env.local` and the whole `var/` folder: it holds the database (for SQLite), uploads, installed themes and plugin secrets.

2. Doctrine records each migration by class name, and the CMS migrations moved from `App\Migrations` to `Cms89\Cms\Migrations`. Rename the records of the migrations your database already ran, then run the rest:

   ```sh
   php bin/console doctrine:migrations:list --no-ansi | grep -o 'App\\Migrations\\Version[0-9]*' | sort -u | while read -r old; do
     php bin/console doctrine:migrations:version "$old" --delete --no-interaction
     php bin/console doctrine:migrations:version "Cms89\\Cms\\Migrations\\${old##*\\}" --add --no-interaction
   done
   php bin/console doctrine:migrations:migrate --no-interaction
   ```

   `doctrine:migrations:status` should then report no new and no unavailable migrations, and `doctrine:schema:validate` should pass.

3. Rename what scripts and cron jobs call:

   | Before | Now |
   | --- | --- |
   | `app:admin:create` | `cms89:admin:create` |
   | `app:media:import-existing` | `cms89:media:import-existing` |
   | `cms:publish-due` | `cms89:publish-due` |
   | `theme:validate`, `theme:pack` | `cms89:theme:validate`, `cms89:theme:pack` |

4. Run `php bin/console assets:install` and clear the cache. Styles and scripts are now served from `/bundles/cms89cms/`.

Plugins move to plugin API 3. Plugin authors can follow [Upgrading from plugin API 2](src/Plugins/README.md#upgrading-from-plugin-api-2).
