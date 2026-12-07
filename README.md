# CMS89

CMS89 is a modular Symfony 8.2 CMS for publishing pages and posts. Editors use a Svelte and Tiptap block editor with autosave, revision history, scheduled publishing, and a shared media library. Production serves the compiled frontend from PHP hosting.

## Run locally

Install Composer, the Symfony CLI, and the PHP version in `.php-version` with the extensions listed in `composer.json`. The Symfony CLI selects that PHP version for the commands below.

```sh
symfony composer install
symfony console doctrine:migrations:migrate --no-interaction
symfony console cms89:admin:create you@example.com
symfony serve -d
```

Sign in at `/login`, then open `/admin/pages`. The administrator command prompts for a password. Development databases, sessions, uploads, and backups live under `var/`. For production, configure a unique `APP_SECRET`, a persistent database, and durable storage for site files.

## Development

Run the PHP checks against a migrated development database.

```sh
symfony composer check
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
- [Theme development](themes/README.md) · [Plugin development](packages/cms/src/Plugins/README.md) · [Public events](packages/cms/src/Plugins/EVENTS.md)
- [Module boundaries and testing](docs/development.md) · [Reusable editor API](frontend/editor/README.md)
- [Local MCP connections](docs/mcp.md) · [MCP editing guide](docs/mcp-editor-guide.md)
