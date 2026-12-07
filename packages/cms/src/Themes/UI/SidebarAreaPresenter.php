<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI;

use Cms89\Cms\Themes\Application\RegisteredSidebarBlockTypes;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\UI\Http\ThemeAreaQuery;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Validator\Constraints as Assert;

/** Builds the block lists of the theme areas screen, with a form for each block action. */
final readonly class SidebarAreaPresenter
{
    public function __construct(
        private RegisteredSidebarBlockTypes $types,
        private FormFactoryInterface $forms,
        private UrlGeneratorInterface $urls,
    ) {
    }

    /**
     * @param array<string, list<array<string, mixed>>> $areas
     *
     * @return array<string, array<string, mixed>>
     */
    public function areas(Theme $theme, array $areas, int $version, ThemeAreaQuery $query, ?string $onlyArea): array
    {
        $available = [];
        foreach ($this->types->all() as $type) {
            $available[$type->name()] = $type;
        }
        $views = [];
        foreach ($theme->areas as $area => $definition) {
            if (!array_key_exists($area, $areas) || (null !== $onlyArea && $area !== $onlyArea)) {
                continue;
            }
            $blocks = [];
            foreach ($areas[$area] as $placement) {
                $block = $placement['id'];
                $blocks[] = [
                    ...$placement,
                    'label' => $this->types->get($placement['type'])->label(),
                    'remove_form' => $this->actionForm('remove', $theme->id, $area, $block, $version, $query)->createView(),
                    'up_form' => $this->actionForm('up', $theme->id, $area, $block, $version, $query)->createView(),
                    'down_form' => $this->actionForm('down', $theme->id, $area, $block, $version, $query)->createView(),
                ];
            }
            $allowed = [];
            foreach ($definition['allowedBlocks'] as $type) {
                if (isset($available[$type])) {
                    $allowed[$type] = $available[$type]->label();
                }
            }
            $views[$area] = [...$definition, 'blocks' => $blocks, 'allowed' => $allowed];
        }

        return $views;
    }

    /**
     * The form behind a block's remove, move up or move down button.
     *
     * @return FormInterface<array<string, mixed>>
     */
    public function actionForm(
        string $action,
        string $themeId,
        string $area,
        string $block,
        int $version,
        ThemeAreaQuery $query,
    ): FormInterface {
        $variation = $query->variation;
        $name = 'theme_area_'.$action.'_'.$block.(null === $variation ? '' : '_'.$variation);
        $url = $this->urls->generate('admin_theme_area_action', [
            'id' => $themeId, 'area' => $area, 'block' => $block, 'action' => $action,
            'variation' => $variation, 'sidebar' => $query->sidebar ? 1 : null, 'region' => $query->region,
        ]);

        return $this->forms->createNamedBuilder($name, FormType::class, ['version' => $version], [
            'action' => $url, 'method' => 'POST', 'csrf_token_id' => $name,
        ])->add('version', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/^[0-9]{1,10}$/D')]])->getForm();
    }
}
