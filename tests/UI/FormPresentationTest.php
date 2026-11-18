<?php

declare(strict_types=1);

namespace App\Tests\UI;

use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Validator\Constraints\NotBlank;
use Twig\Environment;

final class FormPresentationTest extends KernelTestCase
{
    public function testInvalidFieldsKeepTheirLabelsHelpAndAccessibleErrors(): void
    {
        self::bootKernel();
        $form = self::getContainer()->get(FormFactoryInterface::class)->createBuilder(FormType::class, null, ['csrf_protection' => false])
            ->add('name', TextType::class, [
                'help' => 'Choose a name people will recognize.',
                'constraints' => [new NotBlank()],
                'row_attr' => ['class' => 'wide-field'],
            ])
            ->add('layout', ChoiceType::class, [
                'choices' => ['Default' => 'default', 'Compact' => 'compact'],
                'help' => 'Your theme supplies these layouts.',
            ])
            ->add('visible', CheckboxType::class, ['required' => false])
            ->getForm();
        $form->submit(['name' => '', 'layout' => 'missing']);
        self::assertFalse($form->isValid());

        $html = self::getContainer()->get(Environment::class)->createTemplate('{{ form_start(form) }}{{ form_widget(form) }}{{ form_end(form) }}')
            ->render(['form' => $form->createView()]);
        $crawler = new Crawler($html);
        foreach (['name', 'layout'] as $field) {
            $input = $crawler->filter('#form_'.$field);
            self::assertSame('true', $input->attr('aria-invalid'));
            self::assertSame('form_'.$field, $crawler->filter('label[for="form_'.$field.'"]')->attr('for'));
            $descriptions = explode(' ', $input->attr('aria-describedby') ?? '');
            self::assertContains('form_'.$field.'_help', $descriptions);
            self::assertContains('form_'.$field.'_error1', $descriptions);
            self::assertSame(1, $crawler->filter('#form_'.$field.'_help.help-text')->count());
            self::assertSame(1, $crawler->filter('.form-errors #form_'.$field.'_error1')->count());
            self::assertStringContainsString('form-field has-errors', $input->ancestors()->first()->attr('class') ?? '');
        }
        self::assertSame(1, $crawler->filter('.wide-field.form-field.has-errors')->count());
        self::assertNull($crawler->filter('#form_visible')->attr('aria-invalid'));
        self::assertSame('checkbox', $crawler->filter('#form_visible')->attr('type'));
    }
}
