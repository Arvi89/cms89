<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Cms89\Cms\Themes\Contracts\Theme;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Twig\Environment;
use Twig\Markup;
use Twig\RuntimeLoader\FactoryRuntimeLoader;
use Twig\Sandbox\Sandbox;
use Twig\Sandbox\SecurityPolicy;
use Twig\TwigFunction;

final readonly class ThemeSandboxFactory
{
    public function __construct(
        private ThemeAssets $assets,
        #[Autowire('%kernel.cache_dir%/themes')] private string $cacheDirectory,
    ) {
    }

    /** @return array{environment: Environment, sandbox: Sandbox, budget: ThemeRenderBudget} */
    public function create(Theme $theme, ?\Closure $renderArea = null): array
    {
        $environment = new Environment(new ThemeTemplateLoader($theme->directory, $theme->fingerprint), [
            'cache' => $this->cacheDirectory,
            'auto_reload' => true,
            'strict_variables' => true,
            'autoescape' => 'html',
        ]);
        $budget = new ThemeRenderBudget();
        $environment->addRuntimeLoader(new FactoryRuntimeLoader([ThemeRenderBudget::class => static fn (): ThemeRenderBudget => $budget]));
        $environment->addNodeVisitor(new BudgetNodeVisitor());
        $environment->addFunction(new TwigFunction('theme_asset', fn (string $path): string => $this->assets->url($theme, $path)));
        $environment->addFunction(new TwigFunction('theme_area', static fn (string $name): Markup => new Markup(null === $renderArea ? '' : $renderArea($name), 'UTF-8')));
        $policy = new SecurityPolicy(
            allowedTags: ['if', 'for', 'set', 'include', 'extends', 'block', 'with'],
            allowedFilters: ['escape', 'e', 'default', 'date', 'length', 'first', 'last', 'slice', 'trim', 'join', 'upper', 'lower', 'capitalize', 'title', 'replace', 'nl2br', 'number_format', 'round', 'keys', 'merge', 'split', 'abs', 'batch', 'striptags'],
            allowedFunctions: ['theme_asset', 'theme_area', 'parent'],
            allowedTests: ['defined', 'empty', 'same as', 'null', 'none', 'iterable', 'even', 'odd', 'divisible by', 'mapping', 'sequence', 'true'],
        );
        $policy->setStrict(true);

        return ['environment' => $environment, 'sandbox' => new Sandbox($environment, $policy), 'budget' => $budget];
    }
}
