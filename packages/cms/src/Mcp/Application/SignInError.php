<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

/** An OAuth error code (RFC 6749, section 5.2; RFC 7591, section 3.2.2) with a description an app can show. */
final class SignInError extends \RuntimeException
{
    public function __construct(public readonly string $error, string $description)
    {
        parent::__construct($description);
    }
}
