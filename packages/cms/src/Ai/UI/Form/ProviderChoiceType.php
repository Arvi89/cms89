<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\UI\Form;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Event\PostSubmitEvent;
use Symfony\Component\Form\Event\PreSubmitEvent;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormEvents;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\FormView;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * Provider, model and the on/off switch. Each provider's models come from its saved key;
 * cms.js shows only the selected provider's group and can refresh it.
 *
 * @extends AbstractType<array<string, mixed>>
 */
final class ProviderChoiceType extends AbstractType
{
    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['account_models' => [], 'saved_provider' => '', 'saved_model' => '', 'translation_domain' => 'ai_settings']);
        $resolver->setAllowedTypes('account_models', 'array');
        $resolver->setAllowedTypes('saved_provider', 'string');
        $resolver->setAllowedTypes('saved_model', 'string');
    }

    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        /** @var array<string, array{models: list<string>, status: string}> $accounts */
        $accounts = $options['account_models'];
        $savedProvider = $options['saved_provider'];
        $savedModel = $options['saved_model'];
        $models = ['Choose a model' => ''];
        $help = [];
        foreach (AiConfiguration::PROVIDERS as $provider => $name) {
            $account = $accounts[$provider] ?? ['models' => [], 'status' => 'missing'];
            $visible = $account['models'];
            // The saved model stays selectable while the list is not loaded, or after it left the list.
            if ($provider === $savedProvider && '' !== $savedModel && !in_array($savedModel, $visible, true)) {
                $visible[] = $savedModel;
            }
            $models[$name] = array_combine($visible, $visible);
            $help[$provider] = match ($account['status']) {
                'missing' => 'Save an API key for this provider to load its models.',
                'denied' => 'This API key could not list models. Check its permissions or save a replacement key.',
                'ready' => [] === $account['models'] ? 'This account lists no compatible models.' : 'Choose from models available to the saved API key.',
                'refresh' => 'Use Refresh models to load choices for this provider.',
                default => 'The model list could not be loaded. Use Refresh models to try again.',
            };
        }

        $builder
            ->add('enabled', CheckboxType::class, ['label' => 'Use AI features', 'required' => false])
            ->add('provider', ChoiceType::class, [
                'label' => 'AI provider',
                'choices' => array_flip(AiConfiguration::PROVIDERS),
                'placeholder' => '' === $savedProvider ? 'Choose a provider' : null,
                'empty_data' => '',
                'choice_translation_domain' => false,
                'choice_attr' => static fn (string $provider): array => ['data-ai-model-help' => $help[$provider]],
                'attr' => ['data-ai-provider' => ''],
                'constraints' => [new Assert\NotBlank(message: 'Choose a provider.')],
            ])
            ->add('model', ChoiceType::class, [
                'label' => 'Model',
                'choices' => $models,
                'choice_translation_domain' => false,
                'placeholder' => false,
                'required' => false,
                'attr' => ['data-ai-model' => ''],
                'help_attr' => ['data-ai-model-status' => '', 'role' => 'status'],
                'invalid_message' => 'Choose a model available to the saved API key.',
            ])
            ->add('revision', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/\A[a-f0-9]{64}\z/D')]]);

        // Turning AI off needs no model list: keep the saved choice.
        $builder->addEventListener(FormEvents::PRE_SUBMIT, static function (PreSubmitEvent $event) use ($savedProvider, $savedModel): void {
            $data = $event->getData();
            if (is_array($data) && !isset($data['enabled']) && '' === ($data['model'] ?? '') && '' !== $savedModel) {
                $event->setData(['provider' => $savedProvider, 'model' => $savedModel] + $data);
            }
        });
        $builder->addEventListener(FormEvents::POST_SUBMIT, static function (PostSubmitEvent $event): void {
            $form = $event->getForm();
            $model = $form->get('model');
            if ($model->isSynchronized() && '' !== $form->get('provider')->getData() && '' === (string) $model->getData()) {
                $model->addError(new FormError('Choose a model for the selected provider.'));
            }
        });
    }

    public function finishView(FormView $view, FormInterface $form, array $options): void
    {
        $provider = $view['provider'];
        foreach ($provider->vars['choices'] as $choice) {
            if ($choice->value === $provider->vars['value']) {
                $view['model']->vars['help'] = $choice->attr['data-ai-model-help'];
                break;
            }
        }
    }
}
