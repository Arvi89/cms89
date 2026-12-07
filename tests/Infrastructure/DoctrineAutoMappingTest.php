<?php

declare(strict_types=1);

namespace App\Tests\Infrastructure;

use App\Kernel;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Console\Application;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Config\Loader\LoaderInterface;
use Symfony\Component\Console\Tester\CommandTester;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\HttpKernel\KernelInterface;

/**
 * A site installed with `symfony new` keeps the Doctrine recipe's `auto_mapping: true`,
 * unlike this repository's own app. The packages must map cleanly in that host too.
 */
final class DoctrineAutoMappingTest extends KernelTestCase
{
    protected static function createKernel(array $options = []): KernelInterface
    {
        return new class('test', true) extends Kernel {
            public function getCacheDir(): string
            {
                return parent::getCacheDir().'_auto_mapping';
            }

            public function registerContainerConfiguration(LoaderInterface $loader): void
            {
                parent::registerContainerConfiguration($loader);
                $loader->load(static function (ContainerBuilder $container): void {
                    $container->loadFromExtension('doctrine', ['orm' => ['auto_mapping' => true]]);
                });
            }
        };
    }

    public function testAHostThatAutoMapsBundlesValidatesTheCmsAndPluginMappings(): void
    {
        $kernel = self::bootKernel();
        $tester = new CommandTester((new Application($kernel))->find('doctrine:schema:validate'));

        self::assertSame(0, $tester->execute(['--skip-sync' => true]), $tester->getDisplay());
        self::assertStringContainsString('The mapping files are correct', $tester->getDisplay());

        $classes = array_map(
            static fn ($metadata): string => $metadata->getName(),
            self::getContainer()->get(EntityManagerInterface::class)->getMetadataFactory()->getAllMetadata(),
        );
        self::assertContains('Cms89\AiModeration\Domain\Assessment', $classes);
        self::assertContains('Cms89\ContactForm\Domain\Submission', $classes);
        self::assertContains('Cms89\EditorialReview\Domain\DraftReview', $classes);
        self::assertSame([], array_values(array_filter($classes, static fn (string $class): bool => !class_exists($class))));
    }
}
