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
use Symfony\Contracts\Translation\TranslatorInterface;

/**
 * Provider, model and the on/off switch. Each provider's models come from its saved key;
 * cms.js shows only the selected provider's group and loads it when it is not loaded yet.
 *
 * @extends AbstractType<array<string, mixed>>
 */
final class ProviderChoiceType extends AbstractType
{
    private const string NO_PROVIDER = 'Choose a provider to see its models.';
    /** What the model list says in each state, here and in cms.js. */
    private const array HELP = [
        'missing' => 'Save an API key for this provider to load its models.',
        'denied' => 'This API key could not list models. Check its permissions or save a replacement key.',
        'ready' => 'Choose from models available to the saved API key.',
        'empty' => 'This account lists no compatible models.',
        'refresh' => 'Models for this provider load from its saved API key.',
        'unavailable' => 'The model list could not be loaded. Use Refresh models to try again.',
    ];
    /** What cms.js says while it loads a list. It fills in %provider%, %model% and %help%. */
    private const array PROGRESS = [
        'loading' => 'Loading models for %provider%…',
        'refreshing' => 'Refreshing models for %provider%…',
        'refreshed' => 'Models refreshed. %help%',
        'refreshFailed' => 'Models could not be refreshed. Your choices are still here. Try Refresh models again.',
        'savedAbsent' => 'The saved model %model% is absent from the returned list.',
        'replace' => 'Models refreshed. Choose a replacement for %model%.',
        'saved' => '%model% (saved)',
    ];

    public function __construct(private readonly TranslatorInterface $translator)
    {
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['account_models' => [], 'saved_provider' => '', 'saved_model' => '', 'translation_domain' => 'ai_settings']);
        $resolver->setAllowedTypes('account_models', 'array');
        $resolver->setAllowedTypes('saved_provider', 'string');
        $resolver->setAllowedTypes('saved_model', 'string');
    }

    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $savedProvider = $options['saved_provider'];
        $savedModel = $options['saved_model'];
        $models = ['Choose a model' => ''];
        $attr = [];
        foreach (AiConfiguration::PROVIDERS as $provider => $name) {
            $account = self::account($options, $provider);
            $visible = $account['models'];
            // The saved model stays selectable while the list is not loaded, or after it left the list.
            if ($provider === $savedProvider && '' !== $savedModel && !in_array($savedModel, $visible, true)) {
                $visible[] = $savedModel;
            }
            $models[$name] = array_combine($visible, $visible);
            // cms.js shows this help when the provider is selected, and loads the list while its state is "refresh".
            $attr[$provider] = ['data-ai-model-help' => $this->trans(self::help($account)), 'data-ai-model-state' => $account['status']];
        }

        $builder
            ->add('provider', ChoiceType::class, [
                'label' => 'AI provider',
                'choices' => array_flip(AiConfiguration::PROVIDERS),
                'placeholder' => '' === $savedProvider ? 'Choose a provider' : null,
                'empty_data' => '',
                'choice_translation_domain' => false,
                'choice_attr' => static fn (string $provider): array => $attr[$provider],
                'attr' => ['data-ai-provider' => '', 'data-ai-model-help' => $this->trans(self::NO_PROVIDER)],
                'constraints' => [new Assert\NotBlank(message: 'Choose a provider.')],
            ])
            ->add('model', ChoiceType::class, [
                'label' => 'Model',
                'choices' => $models,
                'choice_translation_domain' => false,
                'placeholder' => false,
                'required' => false,
                'attr' => ['data-ai-model' => '', 'data-ai-model-messages' => json_encode(
                    array_map($this->trans(...), self::HELP + self::PROGRESS), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE,
                )],
                'help_attr' => ['data-ai-model-status' => '', 'role' => 'status', 'aria-live' => 'polite'],
                'invalid_message' => 'Choose a model available to the saved API key.',
            ])
            ->add('enabled', CheckboxType::class, ['label' => 'Use AI features', 'required' => false])
            ->add('revision', HiddenType::class, ['constraints' => [new Assert\NotBlank(), new Assert\Regex('/\A[a-f0-9]{64}\z/D')]]);

        $builder->addEventListener(FormEvents::PRE_SUBMIT, static function (PreSubmitEvent $event) use ($savedProvider, $savedModel): void {
            $data = $event->getData();
            if (!is_array($data)) {
                return;
            }
            if ('' === $savedProvider) {
                // The switch only shows once AI is set up: the first choice turns it on.
                $event->setData(['enabled' => '1'] + $data);
            } elseif (!isset($data['enabled']) && '' === ($data['model'] ?? '') && '' !== $savedModel) {
                // Turning AI off needs no model list: keep the saved choice.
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
        // Always rendered, so cms.js has somewhere to say what the model list is doing.
        $provider = (string) $view['provider']->vars['value'];
        $view['model']->vars['help'] = isset(AiConfiguration::PROVIDERS[$provider]) ? self::help(self::account($options, $provider)) : self::NO_PROVIDER;
    }

    /**
     * @param array<string, mixed> $options
     *
     * @return array{models: list<string>, status: string}
     */
    private static function account(array $options, string $provider): array
    {
        /** @var array<string, array{models: list<string>, status: string}> $accounts */
        $accounts = $options['account_models'];

        return $accounts[$provider] ?? ['models' => [], 'status' => 'missing'];
    }

    /** @param array{models: list<string>, status: string} $account */
    private static function help(array $account): string
    {
        $state = 'ready' === $account['status'] && [] === $account['models'] ? 'empty' : $account['status'];

        return self::HELP[$state] ?? self::HELP['unavailable'];
    }

    private function trans(string $message): string
    {
        return $this->translator->trans($message, domain: 'ai_settings');
    }
}
