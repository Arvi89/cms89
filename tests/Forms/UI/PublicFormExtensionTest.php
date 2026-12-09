<?php

declare(strict_types=1);

namespace App\Tests\Forms\UI;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Forms\Contracts\PublicForm;
use Cms89\Cms\Forms\Contracts\PublicFormProtection;
use Cms89\Cms\Forms\UI\Honeypot;
use Cms89\Cms\Forms\UI\PublicFormExtension;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\Extension\Validator\ValidatorExtension;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Form\Forms;
use Symfony\Component\OptionsResolver\Exception\InvalidOptionsException;
use Symfony\Component\Validator\Constraints\Length;
use Symfony\Component\Validator\Constraints\NotBlank;
use Symfony\Component\Validator\Validation;
use Symfony\Contracts\Translation\TranslatorInterface;

final class PublicFormExtensionTest extends KernelTestCase
{
    /** @param list<PublicFormProtection> $protections */
    private function factory(array $protections, string $language = 'en'): FormFactoryInterface
    {
        $site = $this->createStub(SiteIdentityProvider::class);
        $site->method('get')->willReturn(['language' => $language]);

        return Forms::createFormFactoryBuilder()
            ->addExtension(new ValidatorExtension(Validation::createValidator()))
            ->addTypeExtension(new PublicFormExtension($protections, $site))
            ->getFormFactory();
    }

    /** @param array<string, mixed> $options */
    private function contactForm(FormFactoryInterface $factory, array $options = ['public_form' => 'contact']): FormInterface
    {
        return $factory->createNamedBuilder('contact', FormType::class, null, $options)
            ->add('name', TextType::class)
            ->add('message', TextType::class, ['constraints' => [new NotBlank()]])
            ->getForm();
    }

    public function testAFormWithoutAPurposeGetsNoProtection(): void
    {
        $guard = new RecordingProtection('guard');
        $form = $this->contactForm($this->factory([$guard]), []);
        self::assertFalse($form->has(PublicForm::GROUP));
        $form->submit(['name' => 'Reader', 'message' => 'Hello']);
        self::assertTrue($form->isValid());
        self::assertSame([], $guard->calls);
    }

    public function testProtectionsAddTheirFieldsAfterTheFormsOwnFieldsWithItsPurposeAndTheSiteLanguage(): void
    {
        $first = new RecordingProtection('first');
        $second = new RecordingProtection('second');
        $view = $this->contactForm($this->factory([$first, $second], 'fr'))->createView();
        self::assertSame(['name', 'message', 'protection'], array_keys($view->children));
        self::assertSame(['first', 'second'], array_keys($view->children['protection']->children));
        self::assertSame(['build contact fr'], $first->calls);
    }

    public function testProtectionsCheckOnlyValidSubmissionsInOrderAndStopAtTheFirstRefusal(): void
    {
        $passes = new RecordingProtection('passes');
        $refuses = new RecordingProtection('refuses', 'Refused for a reason.');
        $skipped = new RecordingProtection('skipped', 'Never shown.');
        $factory = $this->factory([$passes, $refuses, $skipped]);

        $invalid = $this->contactForm($factory);
        $invalid->submit(['name' => 'Reader', 'message' => '']);
        self::assertFalse($invalid->isValid());
        self::assertNotContains('verify', $passes->calls, 'A form with invalid fields is not checked: it is refused anyway.');

        $form = $this->contactForm($factory);
        $form->submit(['name' => 'Reader', 'message' => 'Keep this.', 'protection' => ['passes' => '', 'refuses' => '', 'skipped' => '']]);
        self::assertFalse($form->isValid());
        self::assertSame(['Refused for a reason.'], array_map(static fn ($error) => $error->getMessage(), iterator_to_array($form->getErrors())));
        self::assertSame('Keep this.', $form->get('message')->getData());
        self::assertContains('verify', $passes->calls);
        self::assertContains('verify', $refuses->calls);
        self::assertNotContains('verify', $skipped->calls);
    }

    public function testAFormInAnotherLanguageThanTheSitePassesItToProtections(): void
    {
        $guard = new RecordingProtection('guard');
        $this->contactForm($this->factory([$guard], 'en'), ['public_form' => 'contact', 'public_form_language' => 'fr']);
        self::assertSame(['build contact fr'], $guard->calls);
        foreach (['fr', 'pt_BR', 'pt-br', 'ast'] as $language) {
            self::assertTrue(PublicForm::isLanguage($language), $language);
        }
        foreach (['', 'fr FR', 'FR', 'french', 'fr_', '<b>', null] as $language) {
            self::assertFalse(PublicForm::isLanguage($language), (string) $language);
        }
        $this->expectException(InvalidOptionsException::class);
        $this->contactForm($this->factory([$guard]), ['public_form' => 'contact', 'public_form_language' => 'fr FR']);
    }

    public function testAMalformedSiteLanguageFallsBackToEnglish(): void
    {
        $guard = new RecordingProtection('guard');
        $this->contactForm($this->factory([$guard], 'fr FR'));
        self::assertSame(['build contact en'], $guard->calls);
    }

    public function testErrorsOfAProtectionsHiddenFieldsAreShownWithTheFormsOwn(): void
    {
        $form = $this->contactForm($this->factory([new HiddenFieldProtection()]));
        $form->submit(['name' => 'Reader', 'message' => 'Hello', 'protection' => ['token' => 'far too long']]);
        self::assertFalse($form->isValid());
        self::assertCount(1, $form->getErrors(), 'The group passes its fields\' errors to the form, whose errors every template shows.');
        self::assertCount(0, $form->get(PublicForm::GROUP)->getErrors());
    }

    public function testAFieldLeftFromAProtectionSwitchedOffSinceThePageWasShownIsIgnored(): void
    {
        $form = $this->contactForm($this->factory([new RecordingProtection('current')]));
        $form->submit(['name' => 'Reader', 'message' => 'Hello', 'protection' => ['current' => '', 'captcha' => 'old-token']]);
        self::assertTrue($form->isValid());
        self::assertSame('Hello', $form->getData()['message']);
        self::assertArrayNotHasKey('protection', $form->getData(), 'The group is not part of the form data.');
    }

    public function testAFormThatCannotBeSentGetsAnEmptyGroup(): void
    {
        $guard = new RecordingProtection('guard');
        $form = $this->contactForm($this->factory([$guard]), ['public_form' => 'contact', 'disabled' => true]);
        self::assertTrue($form->has(PublicForm::GROUP));
        self::assertCount(0, $form->get(PublicForm::GROUP));
        self::assertSame([], $guard->calls);
    }

    public function testOnlyTheSubmittedFormCanBePublic(): void
    {
        $this->expectException(\LogicException::class);
        $this->expectExceptionMessage('must be the form that is submitted');
        $this->factory([])->createNamedBuilder('page', FormType::class)->add('contact', FormType::class, ['public_form' => 'contact'])->getForm();
    }

    public function testAPublicFormCannotHaveAFieldOfItsOwnNamedProtection(): void
    {
        $this->expectException(\LogicException::class);
        $this->expectExceptionMessage('cannot have a field named "protection"');
        $this->factory([])->createNamedBuilder('contact', FormType::class, null, ['public_form' => 'contact'])->add('protection', TextType::class)->getForm();
    }

    public function testAPurposeIsAShortLowercaseName(): void
    {
        foreach (['contact', 'classifieds_contact', 'a2', str_repeat('a', 32)] as $purpose) {
            self::assertTrue(PublicForm::isPurpose($purpose), $purpose);
        }
        foreach (['', 'Contact', 'contact form', 'contact-form', '2fa', str_repeat('a', 33), "contact\n", 12] as $purpose) {
            self::assertFalse(PublicForm::isPurpose($purpose), (string) $purpose);
        }
        $this->expectException(InvalidOptionsException::class);
        $this->contactForm($this->factory([]), ['public_form' => 'Contact form']);
    }

    public function testTheHoneypotRefusesAFilledFieldInTheSiteLanguageAndShowsItEmptyAgain(): void
    {
        $factory = $this->factory([new Honeypot(self::getContainer()->get(TranslatorInterface::class))], 'fr');
        $view = $this->contactForm($factory)->createView()->children['protection']->children['reference'];
        self::assertSame('Laissez ce champ vide', $view->vars['label']);
        self::assertSame(['class' => 'form-trap', 'aria-hidden' => 'true'], $view->vars['row_attr']);
        self::assertSame(['tabindex' => '-1', 'autocomplete' => 'off', 'data-1p-ignore' => 'true', 'data-lpignore' => 'true', 'data-bwignore' => 'true', 'data-form-type' => 'other'], $view->vars['attr']);

        $form = $this->contactForm($factory);
        $form->submit(['name' => 'Reader', 'message' => 'Keep this.', 'protection' => ['reference' => 'https://spam.example.test']]);
        self::assertFalse($form->isValid());
        self::assertSame('Un champ anti-spam caché a été rempli, peut-être par votre navigateur. Envoyez de nouveau le formulaire.', $form->getErrors()[0]->getMessage());
        self::assertSame('Keep this.', $form->get('message')->getData());
        self::assertSame('', $form->createView()->children['protection']->children['reference']->vars['value']);

        foreach ([['reference' => ''], ['reference' => '   '], []] as $protection) {
            $form = $this->contactForm($factory);
            $form->submit(['name' => 'Reader', 'message' => 'Hello', 'protection' => $protection]);
            self::assertTrue($form->isValid());
        }
    }

    public function testEveryPublicFormInTheApplicationGetsTheHoneypot(): void
    {
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $form = self::getContainer()->get(FormFactoryInterface::class)
            ->createNamed('probe', FormType::class, null, ['public_form' => 'probe', 'csrf_protection' => false]);
        self::assertSame([Honeypot::FIELD], array_keys($form->get(PublicForm::GROUP)->all()), 'The CAPTCHA plugin is disabled by default.');
    }
}

/** Adds a hidden field with a constraint, as a CAPTCHA adds its token. */
final class HiddenFieldProtection implements PublicFormProtection
{
    public function buildForm(FormBuilderInterface $group, PublicForm $form): void
    {
        $group->add('token', HiddenType::class, ['constraints' => [new Length(max: 5)]]);
    }

    public function verify(FormInterface $group, PublicForm $form): ?string
    {
        return null;
    }
}

final class RecordingProtection implements PublicFormProtection
{
    /** @var list<string> */
    public array $calls = [];

    public function __construct(private readonly string $field, private readonly ?string $refusal = null)
    {
    }

    public function buildForm(FormBuilderInterface $group, PublicForm $form): void
    {
        $this->calls[] = 'build '.$form->purpose.' '.$form->language;
        $group->add($this->field, TextType::class);
    }

    public function verify(FormInterface $group, PublicForm $form): ?string
    {
        $this->calls[] = 'verify';

        return $this->refusal;
    }
}
