# Public CMS events

Public events describe completed business changes. Subscribe to the event's class
with Symfony's attribute listener; there are no magic event-name strings and no
events for individual setters or draft autosaves.

## Available events

| Namespace | Event | When it is emitted | Payload |
| --- | --- | --- | --- |
| Cms89\Cms\Content\Contracts\Event | PagePublished | First publication, republishing, or updating the live snapshot | pageId, version, slug |
| Cms89\Cms\Content\Contracts\Event | PageUnpublished | A live page becomes a draft | pageId, version, previousSlug |
| Cms89\Cms\Content\Contracts\Event | PageDeleted | A version-checked page deletion succeeds | pageId, version, previousSlug |
| Cms89\Cms\Blog\Contracts\Event | PostPublished | First publication, republishing, or updating the live snapshot | postId, version, slug |
| Cms89\Cms\Blog\Contracts\Event | PostUnpublished | A live post becomes a draft | postId, version, previousSlug |
| Cms89\Cms\Blog\Contracts\Event | PostDeleted | A version-checked post deletion succeeds | postId, version, previousSlug |
| Cms89\Cms\Comments\Contracts\Event | CommentSubmitted | A new comment is persisted, pending or published | commentId, version |
| Cms89\Cms\Comments\Contracts\Event | CommentModerated | A comment's moderation status actually changes | commentId, version, previousStatus, status, automatic |
| Cms89\Cms\Comments\Contracts\Event | CommentReviewConfirmed | An administrator explicitly keeps a reviewed comment published | commentId, version |
| Cms89\Cms\Media\Contracts\Event | MediaCreated | A media-library record is first created, including uploads, imports, PDFs and external videos | mediaId, mimeType |
| Cms89\Cms\Media\Contracts\Event | MediaMoved | An existing asset moves to a different collection or to Unsorted | mediaId, previousFolderId, folderId |
| Cms89\Cms\Identity\Contracts\Event | UserRegistered | An account is first saved, including administrator-created accounts | userId, version, username |
| Cms89\Cms\Identity\Contracts\Event | UserUpdated | Persisted account details change, including password-reset callbacks | userId, version, changedFields |
| Cms89\Cms\Identity\Contracts\Event | UserVerified | An existing account's email verification changes from false to true | userId, version |

Each event is an immutable value object and includes occurredAt as a DateTimeImmutable.
Versioned payloads contain the persisted
version after the change; deletion uses the final version of the removed record.
A deleted draft may have no previous public slug. The payload never exposes ORM
entities, email addresses, passwords, hashes, verification links, or draft content.
UserUpdated.changedFields contains field names only; a password change is named
password, never its hash. Verification also emits UserUpdated with emailVerified.

CommentModerated.automatic is an optional boolean that defaults to false for
human moderation. Automated public moderation actions, such as a plugin's hold,
emit true. A completed AI flag is acknowledged when a moderator makes a status
decision; the plugin's own automatic hold leaves the flag open for human review.

CommentReviewConfirmed records an explicit Keep published decision without
changing publication status. It advances the comment version and runs inside the
same write transaction. Review tools can acknowledge their concerns for that
comment; no provider request is needed, including while a plugin is disabled.
Comment bodies are immutable, so the expected comment version protects the
content decision. Re-saving an unchanged comment does not emit this event.

A publication event does not mean a page was merely saved: draft edits to an
already-published document do not emit it. Calling publish again updates the live
snapshot and emits another publication event. Re-saving an unchanged record,
repeating an identical collection move, and importing an already-known video do
not emit duplicate events. Media deletion is not currently a CMS operation, so
there is no speculative MediaDeleted event.

## Subscribe with Symfony

~~~php
namespace Acme\ExamplePlugin;

use Cms89\Cms\Content\Contracts\Event\PagePublished;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;

final readonly class QueueSearchUpdate
{
    public function __construct(private PluginManager $plugins)
    {
    }

    #[AsEventListener]
    public function __invoke(PagePublished $event): void
    {
        if (!$this->plugins->isEnabled('example-plugin')) {
            return;
        }

        // Queue a message containing $event->pageId and $event->version.
        // Read the published page through a public Content contract in the worker.
    }
}
~~~

Installed plugin code remains registered while disabled. Operational listeners
and queued handlers must check PluginManager.isEnabled() before starting feature
work. Local history display and housekeeping may remain active: for example, the
AI plugin cancels an outdated queued assessment after human moderation even while
disabled. Such housekeeping must not queue provider requests or change comment
publication. Queued handlers must also check availability again before applying
results after a network call: the administrator may disable the plugin while a
request is in flight.

## Timing and transactions

Events are synchronous notifications after the write has been flushed and the
owning module's database side effects have succeeded, **inside the same write
transaction**. The transaction has not committed when a listener runs. Other
connections and workers cannot rely on seeing that change yet. Listeners may
therefore be invoked for a transaction that later rolls back.

A listener exception aborts the owning write. A plugin that needs external work
should durably enqueue it on the same Doctrine connection and transaction, then
return. The AI moderation plugin's background mode demonstrates this with a
Doctrine-backed Messenger transport. Database writes and the queued message
commit together or roll back together; workers only make provider calls after
the queue row commits. Its optional request mode defers the check until the main
HTTP response, after the write commits, rather than invoking a provider in the
event listener. Request mode has manual retries instead of durable job delivery.

Do not make HTTP calls, send emails, write to a separate broker, or perform other
irreversible actions directly in a synchronous listener. Dispatching to a
different connection or an external transport is not atomically coupled to the
business write; use an outbox or equivalent delivery guarantee in that case.
The native dispatcher does not provide a persisted event log or replay.

## Delivery, authority and compatibility

Workers can receive a message more than once. Make handlers idempotent using the
record ID and relevant version, and load fresh state through public module
contracts. Check expected versions before changing state; a late automated result
must not overwrite a newer human decision. Deleted or no-longer-published records
must be handled as unavailable rather than reconstructed from an old event.

Events report facts; they are not authorization tokens or a mutable decision bus.
Use an explicit policy contract when a plugin must participate before publication,
and use public action contracts for moderation instead of modifying Comments entities.

The event classes and documented fields are the public plugin API. Prefer
optional additive fields; changing meanings or removing fields needs a documented
API migration. Keep events focused on durable business boundaries rather than
exposing repository implementation details.
