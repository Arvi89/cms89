# Publishing

In a page or post editor, open the arrow next to Publish and choose Schedule for
later. Pick a future local date and time, then Schedule. The CMS saves pending
edits first. At the scheduled time the latest saved draft goes live, including
edits saved after scheduling; unsaved edits in an open editor are not included.
Publishing, unpublishing or deleting content cancels its schedule and revokes
its shared preview. You can cancel an existing schedule or revoke a
preview link while your current draft has unsaved changes or an edit conflict.

Set the publishing timezone in Site settings. Stored times are UTC.

Due items are published during normal requests to the site, at most once a
minute, after the response is sent. No cron job or worker is required. On a site
with little traffic an item goes live with the first visit after its time. For
exact timing, also run php bin/console cms89:publish-due --env=prod every minute
from your hosting cron panel. To rely on cron alone, turn the request check off:

```yaml
# config/packages/cms89_cms.yaml
cms89_cms:
    publishing:
        publish_on_requests: false
```

A late run still uses the chosen first publication date. Scheduled updates keep
the original publication date. If an item fails, the publisher records it under
Scheduled and in the application log, and continues with the other due items.
Correct the draft and schedule it again. Restored schedules are paused until
explicitly rescheduled. If scheduled items are still waiting five minutes after
their time, the admin overview shows **Overdue scheduled publications**.

Shared previews are signed, expiring links to a saved snapshot. Creating a new
link revokes the old one. Anyone holding a valid link can read its snapshot and
the media referenced by that snapshot. Media is not otherwise made public.
Forms and scripts are disabled. Links expire after 1, 7 or 30 days, and can be
revoked immediately. Linked galleries and dynamic feeds are reusable content;
their source data can still change independently of the document.

PublicationSource is the owner-module adapter. It captures a draft and uses that
module's existing domain publication, history, redirect, event and media logic.
PublicationWorkflow orchestrates locks, schedules and preview snapshots.
