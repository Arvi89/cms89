<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Error;

/**
 * A failure whose message is written for the person using the CMS and is safe to show them.
 *
 * Throw this (or a subclass) for validation and conflict messages, and catch this rather
 * than \DomainException: framework and library code also throw \DomainException, and their
 * messages must not reach editors or visitors. It extends \DomainException so plugins that
 * still catch the parent type keep working.
 */
class UserFacingError extends \DomainException
{
}
