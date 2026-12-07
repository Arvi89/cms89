<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Event\PostSubmitEvent;
use Symfony\Component\Form\Event\PreSubmitEvent;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormEvents;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\FormView;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints\NotBlank;

/** Shared settings fields for plugins that request structured text responses. */
final class AiProviderSettingsType extends AbstractType
{
    public const array PROVIDERS = ['OpenAI' => 'openai', 'Anthropic' => 'anthropic', 'Mistral' => 'mistral'];

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'account_models' => [], 'saved_provider' => null, 'saved_model' => null, 'shared_credentials' => false, 'provider_required' => false,
        ]);
    }

    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $accounts = $options['account_models'];
        $savedProvider = $options['saved_provider'];
        $savedModel = $options['saved_model'];
        $sharedCredentials = $options['shared_credentials'];
        $required = !$sharedCredentials || $options['provider_required'];
        $choices = ['Choose a model' => ''];
        $help = [];
        foreach (self::PROVIDERS as $label => $provider) {
            $account = $accounts[$provider] ?? ['models' => [], 'status' => 'missing'];
            $models = $account['models'];
            $visibleModels = $models;
            if ($sharedCredentials && $provider === $savedProvider && '' !== $savedModel && null !== $savedModel
                && !in_array($savedModel, $models, true)) {
                $visibleModels[] = $savedModel;
            }
            $choices[$label] = array_combine($visibleModels, $visibleModels);
            $help[$provider] = match ($account['status']) {
                'missing' => $sharedCredentials
                    ? 'Save a shared API key to load models for this provider.'
                    : 'Save an API key for this provider to load its models.',
                'denied' => 'This API key could not list models. Check its permissions or save a replacement key.',
                'ready' => [] === $models ? 'This account lists no compatible models.' : 'Choose from models available to the saved API key.',
                'refresh' => 'Use Refresh models to load choices for this provider.',
                default => 'The model list could not be loaded. Use Refresh models to try again.',
            };
            if ($provider === $savedProvider && null !== $savedModel && !in_array($savedModel, $models, true)) {
                $help[$provider] .= ' The current model is '.$savedModel.'.';
            }
        }

        $builder
            ->add('provider', ChoiceType::class, [
                'label' => 'AI provider',
                'choices' => self::PROVIDERS,
                'placeholder' => $required ? null : 'Disabled',
                'required' => $required,
                'empty_data' => '',
                'choice_translation_domain' => false,
                'choice_attr' => static fn (string $provider): array => ['data-ai-model-help' => $help[$provider]],
                'attr' => ['data-ai-provider' => ''],
                'constraints' => $required ? [new NotBlank()] : [],
            ])
            ->add('model', ChoiceType::class, [
                'label' => 'Model',
                'choices' => $choices,
                'choice_translation_domain' => false,
                'placeholder' => false,
                'required' => false,
                'attr' => ['data-ai-model' => ''],
                'help_attr' => ['data-ai-model-status' => '', 'role' => 'status'],
                'invalid_message' => 'Choose a model available to the saved API key.',
            ]);

        if ($sharedCredentials) {
            if ($options['provider_required']) {
                $builder->addEventListener(FormEvents::PRE_SUBMIT, static function (PreSubmitEvent $event) use ($savedProvider, $savedModel): void {
                    $data = $event->getData();
                    if (is_array($data) && !isset($data['enabled']) && '' === ($data['model'] ?? '')
                        && is_string($savedProvider) && is_string($savedModel) && '' !== $savedModel) {
                        $data['provider'] = $savedProvider;
                        $data['model'] = $savedModel;
                        $event->setData($data);
                    }
                });
            }

            $builder->addEventListener(FormEvents::POST_SUBMIT, static function (PostSubmitEvent $event) use ($accounts, $savedProvider, $savedModel): void {
                $form = $event->getForm();
                $provider = $form->get('provider')->getData();
                $model = $form->get('model');
                $selected = $model->getData();
                if (null === $provider || '' === $provider || !$model->isSynchronized()) {
                    return;
                }
                if (!is_string($selected) || '' === $selected) {
                    $model->addError(new FormError('Choose a model for the selected provider.'));
                } elseif (($provider !== $savedProvider || $selected !== $savedModel) && !in_array($selected, $accounts[$provider]['models'] ?? [], true)) {
                    $model->addError(new FormError('Choose a model available to the saved API key.'));
                }
            });

            return;
        }

        $builder->addEventListener(FormEvents::PRE_SUBMIT, static function (PreSubmitEvent $event) use ($accounts, $savedProvider, $savedModel): void {
            $data = $event->getData();
            if (!is_array($data)) {
                return;
            }

            $keyChanged = isset($data['removeKey']) || (is_string($data['apiKey'] ?? null) && '' !== trim($data['apiKey']));
            $keepingModel = ($data['provider'] ?? null) === $savedProvider && ($data['model'] ?? null) === $savedModel;
            if ($keyChanged || ($keepingModel && !in_array($savedModel, $accounts[$savedProvider]['models'] ?? [], true))) {
                $data['model'] = '';
                $event->setData($data);
            }
        });

        $builder->addEventListener(FormEvents::POST_SUBMIT, static function (PostSubmitEvent $event) use ($accounts, $savedProvider): void {
            $form = $event->getForm();
            $provider = $form->get('provider')->getData();
            $model = $form->get('model');
            $selected = $model->getData();
            if (!$model->isSynchronized() || !is_string($provider) || !is_string($selected)) {
                return;
            }

            if ('' !== $selected && !in_array($selected, $accounts[$provider]['models'] ?? [], true)) {
                $model->addError(new FormError('Choose a model for the selected provider.'));
            } elseif ('' === $selected && $provider !== $savedProvider && !$form->get('removeKey')->getData()
                && '' === trim((string) $form->get('apiKey')->getData())) {
                $model->addError(new FormError('Choose a model to switch providers, or save an API key first.'));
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
        if ($options['shared_credentials']) {
            return;
        }
        $view['apiKey']->vars['attr']['data-ai-api-key'] = '';
        $view['removeKey']->vars['attr']['data-ai-remove-key'] = '';
    }
}
