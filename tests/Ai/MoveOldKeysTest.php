<?php

declare(strict_types=1);

namespace App\Tests\Ai;

use Cms89\Cms\Ai\Application\MoveOldKeys;
use Cms89\Cms\Ai\Domain\ProviderSettings;
use Cms89\Cms\Ai\Domain\ProviderSettingsRepository;
use Cms89\Cms\Ai\Infrastructure\Security\OldPluginVaults;
use Cms89\Cms\Ai\Infrastructure\Security\VaultProviderKeys;
use Cms89\Cms\Ai\UI\Console\MoveOldKeysCommand;
use PHPUnit\Framework\TestCase;
use Symfony\Bundle\FrameworkBundle\Secrets\SodiumVault;
use Symfony\Component\Console\Tester\CommandTester;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\FlockStore;

final class MoveOldKeysTest extends TestCase
{
    private string $directory;
    private VaultProviderKeys $keys;
    private ?ProviderSettings $settings = null;
    private int $saves = 0;
    private CommandTester $command;

    protected function setUp(): void
    {
        $this->directory = sys_get_temp_dir().'/cms89-ai-move-'.bin2hex(random_bytes(8));
        $locks = new LockFactory(new FlockStore());
        $this->keys = new VaultProviderKeys($this->directory.'/ai-keys', $locks);
        $repository = new class($this) implements ProviderSettingsRepository {
            public function __construct(private readonly MoveOldKeysTest $test)
            {
            }

            public function get(): ?ProviderSettings
            {
                return $this->test->savedSettings();
            }

            public function save(ProviderSettings $settings): void
            {
                $this->test->saved($settings);
            }
        };
        $move = new MoveOldKeys($this->keys, new OldPluginVaults($this->directory.'/plugin-secrets'), $repository, $locks);
        $this->command = new CommandTester(new MoveOldKeysCommand($move));
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->directory);
    }

    public function savedSettings(): ?ProviderSettings
    {
        return $this->settings;
    }

    public function saved(ProviderSettings $settings): void
    {
        $this->settings = $settings;
        ++$this->saves;
    }

    public function testOldKeysMoveOnceAndAKeyAlreadyInAiSettingsWins(): void
    {
        $this->oldKey('ai-moderation', 'AI_MODERATION_OPENAI_KEY', 'moderation-openai-key');
        $this->oldKey('editorial-review', 'OPENAI_KEY', 'older-editorial-openai-key');
        $this->oldKey('editorial-review', 'ANTHROPIC_KEY', 'editorial-anthropic-key');
        $this->oldKey('editorial-review', 'MISTRAL_KEY', 'editorial-mistral-key');
        $this->keys->set('mistral', 'current-mistral-key');

        $this->command->execute([]);
        $this->command->assertCommandIsSuccessful();
        $output = $this->command->getDisplay();
        self::assertStringContainsString('OpenAI: moved from AI comment moderation.', $output);
        self::assertStringContainsString('Anthropic: moved from editorial review.', $output);
        self::assertStringContainsString('Mistral: kept the key already in AI settings, deleted the copy from editorial review.', $output);
        foreach (['moderation-openai-key', 'editorial-anthropic-key', 'current-mistral-key'] as $key) {
            self::assertStringNotContainsString($key, $output);
        }

        self::assertSame('moderation-openai-key', $this->keys->get('openai'));
        self::assertSame('editorial-anthropic-key', $this->keys->get('anthropic'));
        self::assertSame('current-mistral-key', $this->keys->get('mistral'));
        self::assertSame([], (new SodiumVault($this->directory.'/plugin-secrets/ai-moderation'))->list());
        self::assertSame([], (new SodiumVault($this->directory.'/plugin-secrets/editorial-review'))->list());
        // Moved keys change the AI settings revision, so open forms and pending checks see the change.
        self::assertSame(1, $this->saves);

        $this->command->execute([]);
        $this->command->assertCommandIsSuccessful();
        self::assertStringContainsString('No old API keys found. Nothing to move.', $this->command->getDisplay());
        self::assertSame(1, $this->saves);
    }

    public function testASiteWithoutOldVaultsHasNothingToMove(): void
    {
        $this->command->execute([]);
        $this->command->assertCommandIsSuccessful();
        self::assertStringContainsString('No old API keys found. Nothing to move.', $this->command->getDisplay());
        self::assertFalse($this->keys->has('openai'));
        self::assertDirectoryDoesNotExist($this->directory.'/plugin-secrets');
        self::assertSame(0, $this->saves);
    }

    private function oldKey(string $plugin, string $name, string $value): void
    {
        $vault = new SodiumVault($this->directory.'/plugin-secrets/'.$plugin);
        $vault->generateKeys();
        $vault->seal($name, $value);
        // The credentials-cache run keeps opcache on without timestamp checks, like many production servers.
        if (function_exists('opcache_invalidate')) {
            foreach (glob($this->directory.'/plugin-secrets/'.$plugin.'/*.php') ?: [] as $file) {
                opcache_invalidate($file, true);
            }
        }
    }
}
