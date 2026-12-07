<?php

declare(strict_types=1);

use Symfony\Component\Routing\Loader\Configurator\RoutingConfigurator;

/*
 * Host applications import this file last, because the site module ends with the page routes:
 *
 *     cms89:
 *         resource: '@Cms89CmsBundle/config/routes.php'
 */
return static function (RoutingConfigurator $routes): void {
    $routes->import(['path' => '../src/Admin/UI/Http/', 'namespace' => 'Cms89\\Cms\\Admin\\UI\\Http'], 'attribute');
    // Plugin routes come before the modules so the site's page routes cannot shadow them.
    $routes->import('.', 'cms89_plugins');
    foreach (['Identity', 'Editor', 'Content', 'Site', 'Blog', 'Comments', 'Media', 'History', 'Patterns', 'Themes', 'Search', 'Ai', 'Plugins', 'Publishing', 'Backups', 'Mcp'] as $module) {
        $routes->import(['path' => "../src/$module/UI/Http/", 'namespace' => "Cms89\\Cms\\$module\\UI\\Http"], 'attribute');
    }
};
