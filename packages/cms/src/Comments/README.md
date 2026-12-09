# Comments and submission protection

The public comment form requires an authenticated account and Symfony CSRF
validation. It is a public form (`comment`), so the hidden anti-spam field and,
when enabled, CAPTCHA check it with the rest of the form. Once the form is
valid, its controller calls `CommentSubmissionProtection::submit()` before
persistence or any AI event.

The guard applies persisted, versioned settings: a saved-comment cooldown,
account minute/hour quotas, generous network minute/hour quotas, and a duplicate
window. `ManageCommentSettings::configure(requireApproval, version, protection)`
accepts a partial array of numeric protection settings. Omitted values remain
unchanged. The default values are 10 seconds, 5/minute, 30/hour, 60/network-minute,
300/network-hour, and a 600-second duplicate window. Cooldown and duplicate
matching accept zero to disable those individual checks; rate quotas remain
positive. Network ceilings cannot be lower than account ceilings.

Symfony rate limiters count attempts whose form is valid. A submission refused
by a public form protection, such as a failed CAPTCHA, never reaches them.
Their normal cache/lock backend owns the counters. A changed quota starts a new
window for that quota; changing approval settings does not reset budgets.
A network is `ClientNetwork::of()` of the request: the IPv4 address Symfony
resolves, or its IPv6 /64, since one IPv6 host can send from any address in
its /64. Network keys are HMACs of it with the application secret, so neither
IP addresses nor networks are stored in the limiter state.

Cooldown and duplicate checks use saved comment timestamps. Duplicate matching
uses the same author, post and trimmed plain-text body, across all moderation
statuses. The Symfony textarea transformer normalizes form line endings. A
per-account Symfony lock protects the checks and save callback together;
concurrent submissions reject promptly instead of waiting on AI.

The callback saves the comment and returns its `CommentView`.
`CommentSubmissionRejected` carries the retry delay and public explanation;
the controller renders HTTP 429 with Retry-After and the unchanged form text.
No blocked-attempt moderation item or notification is created. Trusted
import/fixture code can continue to use `SubmitComment` directly; every public
submission entry point must use the protection guard.
