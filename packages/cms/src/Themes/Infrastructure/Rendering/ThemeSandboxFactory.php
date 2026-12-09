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
use Twig\TwigFilter;
use Twig\TwigFunction;

final readonly class ThemeSandboxFactory
{
    public function __construct(
        private ThemeAssets $assets,
        #[Autowire('%kernel.cache_dir%/themes')] private string $cacheDirectory,
    ) {
    }

    /**
     * @param (\Closure(): string)|null $language the site's language when a template asks for a translation
     *
     * @return array{environment: Environment, sandbox: Sandbox, budget: ThemeRenderBudget}
     */
    public function create(Theme $theme, ?\Closure $renderArea = null, ?\Closure $language = null): array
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
        // {{ 'Read more'|trans }} shows the theme's own translation of its English text in the site's language, when it has one.
        // Like Symfony's filter, an empty value shows nothing and the result is escaped as usual. A slot is HTML, though:
        // passed as a value, it keeps its markup, while the words around it and other values are escaped here.
        $environment->addFilter(new TwigFilter('trans', static function (string|Markup|null $text, array $parameters = []) use ($theme, $language): string|Markup {
            if (null === $text) {
                return '';
            }
            $translated = $theme->translations[null === $language ? 'en' : $language()][(string) $text] ?? null;
            $html = $text instanceof Markup || array_any($parameters, static fn (mixed $value): bool => $value instanceof Markup);
            $escape = static fn (string $plain): string => $html ? htmlspecialchars($plain, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') : $plain;
            $values = array_map(static fn (mixed $value): string => match (true) {
                $value instanceof Markup => (string) $value,
                is_scalar($value) || null === $value => $escape((string) $value),
                default => throw new \InvalidArgumentException('Translation parameters must be text, numbers or slots.'),
            }, $parameters);
            $words = null === $translated && $text instanceof Markup ? (string) $text : $escape($translated ?? (string) $text);
            $result = strtr($words, $values);

            return $html ? new Markup($result, 'UTF-8') : $result;
        }));
        $policy = new SecurityPolicy(
            allowedTags: ['if', 'for', 'set', 'include', 'extends', 'block', 'with'],
            allowedFilters: ['escape', 'e', 'trans', 'default', 'date', 'length', 'first', 'last', 'slice', 'trim', 'join', 'upper', 'lower', 'capitalize', 'title', 'replace', 'nl2br', 'number_format', 'round', 'keys', 'merge', 'split', 'abs', 'batch', 'striptags'],
            allowedFunctions: ['theme_asset', 'theme_area', 'parent'],
            allowedTests: ['defined', 'empty', 'same as', 'null', 'none', 'iterable', 'even', 'odd', 'divisible by', 'mapping', 'sequence', 'true'],
        );
        $policy->setStrict(true);

        return ['environment' => $environment, 'sandbox' => new Sandbox($environment, $policy), 'budget' => $budget];
    }
}
