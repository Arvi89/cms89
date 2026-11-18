# CMS89

CMS89 is a modular Symfony 8.1 CMS for publishing pages and posts. Editors use a Svelte and Tiptap block editor with autosave, revision history, scheduled publishing, and a shared media library. Production serves the compiled frontend from PHP hosting.

## Run locally

Use PHP 8.4 or later with the extensions listed in `composer.json`, Composer, and SQLite. The Symfony CLI uses the PHP version in `.php-version`.

```sh
composer install
php bin/console doctrine:migrations:migrate --no-interaction
php bin/console app:admin:create you@example.com
symfony serve -d
```

Sign in at `/login`, then open `/admin/pages`. The administrator command prompts for a password. Development databases, sessions, uploads, and backups live under `var/`. For production, configure a unique `APP_SECRET`, a persistent database, and durable storage for site files.

## Development

Run the PHP checks against a migrated development database.

```sh
composer check
```

Use Node 20.20 or later to work on the frontend. Commit the generated files under `public/editor/` and `public/document.css` with their sources. Deploy the complete asset directory together.

```sh
npm ci
npm run check
npm test
npm run build
```

The GitHub Actions workflow runs both check sets and verifies that a clean build matches the shipped frontend files.

## Guides

- [Writing, the block editor, media, and revisions](docs/writing.md)
- [Site administration, accounts, navigation, and moderation](docs/administration.md)
- [Scheduling and shared previews](docs/publishing.md) · [Content archives and restore](docs/backups.md) · [Post series](docs/series.md)
- [Theme development](themes/README.md) · [Plugin development](src/Plugins/README.md) · [Public events](src/Plugins/EVENTS.md)
- [Module boundaries and testing](docs/development.md) · [Reusable editor API](frontend/editor/README.md)
- [Local MCP connections](docs/mcp.md) · [MCP editing guide](docs/mcp-editor-guide.md)
