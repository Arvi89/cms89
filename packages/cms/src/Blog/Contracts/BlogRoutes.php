<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

/**
 * Blog URLs start with the Blog page's own address (/blog by default), so renaming that page moves the blog.
 * Routes take the address as their {blog} parameter; URL generation fills it in, and the condition
 * lets other pages keep paths that merely look like blog paths.
 */
final class BlogRoutes
{
    public const string PARAMETER = 'blog';
    public const string ADDRESS = '[a-z0-9]+(?:-[a-z0-9]+)*';
    public const string CONDITION = "service('blog_address').is(params['blog'])";
    /** After fixed routes and plugin page routes, before ordinary pages at /{slug}. */
    public const int PRIORITY = -90;

    private function __construct()
    {
    }
}
