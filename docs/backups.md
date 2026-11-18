# Content archives

Backups in the administration exports a private ZIP and offers upload, review
and restore. Restore replaces content rather than merging it. It requires an
administrator, a CSRF-protected confirmation and the administrator's password.
A change to content after review invalidates the confirmation: upload/review
again. A private recovery archive is always created before replacement.

Included: pages and posts (draft and published), comments, taxonomies, series,
media metadata and originals, galleries, menus, identity, patterns, revisions,
URL history, theme files/settings/areas/variations and publication schedules.

Excluded: accounts and passwords, account settings/tokens, sessions, application
and email secrets, AI connections/activity, plugin settings/API keys/private inboxes, queues, caches and
derived image variants. Those remain unchanged on the destination. Install and
configure required plugins separately. Comment author IDs and revision actor IDs
are preserved; importing content does not create accounts for those authors.

Preview links are revoked and restored schedules are paused. Optimistic versions
are advanced so an old open editor cannot overwrite restored content. Reload
open editors after restoring.

Use archives only from a trusted site. Checksums detect damage, not authenticity.
The archive schema and theme versions must match the destination. Existing theme
or immutable media files must have identical contents. Missing theme/media files
are copied; existing originals are never deleted. A missing original on the
current site prevents creation of its recovery copy: repair it before restoring.

Command line (same application PHP, environment and migrations as the site):
php bin/console cms:backup:export /private/path/site.zip --env=prod
php bin/console cms:backup:inspect /private/path/site.zip --env=prod
php bin/console cms:backup:restore /private/path/site.zip --force --env=prod

CLI export refuses to overwrite files. Archives are private files in
var/backups_ENV; web exports are removed after download. Recovery archives remain
there for administrators to retain or delete through their hosting/file tools.
Keep them outside the web root. The web page links the latest recovery archive
for the current session. ZIP uploads are capped at 256 MB compressed / 1 GB
expanded / 20,000 files; hosting PHP upload limits may be smaller.

Architecture: Backups owns archive validation/orchestration. BackupData uses an
explicit core-content table allowlist; adding a new persistent feature requires
an explicit archive-format/schema decision. BackupFiles adapters in Media and
Themes own their file inventory and validation. Restore validates every entry,
path, checksum and schema before writing, rejects links/executables, takes a
Symfony lock and commits content in a database transaction. Existing plugin
inboxes/settings and identity tables are outside that transaction's allowlist.
