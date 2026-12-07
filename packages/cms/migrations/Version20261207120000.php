<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\DBAL\Types\Types;
use Doctrine\Migrations\AbstractMigration;

/**
 * AI settings move from the AI comment moderation plugin into the core.
 *
 * The provider, model and on/off switch move into ai_settings, and the plugins lose their
 * copies. API keys are files, not rows: `cms89:ai:move-keys` moves those.
 */
final class Version20261207120000 extends AbstractMigration
{
    private const array TABLE = [
        SQLitePlatform::class => 'CREATE TABLE ai_settings (version INTEGER DEFAULT 1 NOT NULL, enabled BOOLEAN NOT NULL, provider VARCHAR(20) NOT NULL, model VARCHAR(120) NOT NULL, key_revision INTEGER NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))',
        PostgreSQLPlatform::class => 'CREATE TABLE ai_settings (version INT DEFAULT 1 NOT NULL, enabled BOOLEAN NOT NULL, provider VARCHAR(20) NOT NULL, model VARCHAR(120) NOT NULL, key_revision INT NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))',
        AbstractMySQLPlatform::class => 'CREATE TABLE ai_settings (version INT DEFAULT 1 NOT NULL, enabled TINYINT NOT NULL, provider VARCHAR(20) NOT NULL, model VARCHAR(120) NOT NULL, key_revision INT NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`',
    ];

    /** Settings each plugin kept for the provider and model, in the order they were trusted. */
    private const array OLD_CHOICES = [
        'editorial-review' => ['provider', 'model'],
        'classifieds' => ['aiProvider', 'aiModel'],
        'events' => ['aiProvider', 'aiModel'],
    ];

    /** Settings that leave each plugin. */
    private const array OLD_SETTINGS = [
        'ai-moderation' => ['provider', 'model', 'keyRevision', 'aiEnabled', 'sharedConfigured', 'supersededKeys', 'automaticCommentsReady', 'sharedRevision'],
        'editorial-review' => ['provider', 'model', 'keyRevision'],
        'classifieds' => ['aiProvider', 'aiModel'],
        'events' => ['aiProvider', 'aiModel'],
    ];

    public function getDescription(): string
    {
        return 'Move the AI provider and model from plugin settings into core AI settings';
    }

    public function up(Schema $schema): void
    {
        $table = null;
        foreach (self::TABLE as $platform => $sql) {
            if ($this->platform instanceof $platform) {
                $table = $sql;
            }
        }
        $this->abortIf(null === $table, 'CMS89 supports SQLite, PostgreSQL and MySQL.');
        $this->addSql($table);

        $settings = [];
        foreach ($this->connection->fetchAllKeyValue('SELECT id, settings FROM plugin_states') as $id => $json) {
            if (isset(self::OLD_SETTINGS[$id])) {
                $decoded = json_decode((string) $json, true);
                $settings[$id] = is_array($decoded) ? $decoded : [];
            }
        }

        $choice = $this->choice($settings);
        if (null !== $choice) {
            $this->addSql(
                'INSERT INTO ai_settings (id, version, enabled, provider, model, key_revision) VALUES (?, 1, ?, ?, ?, 0)',
                ['ai', $choice['enabled'], $choice['provider'], $choice['model']],
                [Types::STRING, Types::BOOLEAN, Types::STRING, Types::STRING],
            );
        }

        foreach ($settings as $id => $values) {
            $kept = array_diff_key($values, array_flip(self::OLD_SETTINGS[$id]));
            // Moderation settings saved before the processing choice existed ran in the background.
            if ('ai-moderation' === $id && [] !== $values && !array_key_exists('processing', $values)) {
                $kept['processing'] = 'background';
            }
            if ($kept !== $values) {
                $this->addSql('UPDATE plugin_states SET settings = ? WHERE id = ?', [$kept, $id], [Types::JSON, Types::STRING]);
            }
        }
    }

    public function down(Schema $schema): void
    {
        // The plugins fall back to their defaults; save the provider and model again after a downgrade.
        $this->addSql('DROP TABLE ai_settings');
    }

    /**
     * The choice AI settings start with. Settings confirmed in AI comment moderation come first;
     * otherwise the first plugin that had its own provider and model.
     *
     * @param array<string, array<string, mixed>> $settings
     *
     * @return array{enabled: bool, provider: string, model: string}|null
     */
    private function choice(array $settings): ?array
    {
        $moderation = $settings['ai-moderation'] ?? [];
        $shared = $this->valid($moderation['provider'] ?? null, $moderation['model'] ?? null)
            ? ['enabled' => false !== ($moderation['aiEnabled'] ?? true), 'provider' => $moderation['provider'], 'model' => $moderation['model']]
            : null;
        if (null !== $shared && true === ($moderation['sharedConfigured'] ?? false)) {
            return $shared;
        }
        foreach (self::OLD_CHOICES as $id => [$provider, $model]) {
            if ($this->valid($settings[$id][$provider] ?? null, $settings[$id][$model] ?? null)) {
                return ['enabled' => true, 'provider' => $settings[$id][$provider], 'model' => $settings[$id][$model]];
            }
        }

        return $shared;
    }

    /**
     * @phpstan-assert-if-true string $provider
     * @phpstan-assert-if-true string $model
     */
    private function valid(mixed $provider, mixed $model): bool
    {
        return in_array($provider, ['openai', 'anthropic', 'mistral'], true)
            && is_string($model) && 1 === preg_match('/\A[a-zA-Z0-9][a-zA-Z0-9._:\/-]{0,119}\z/D', $model);
    }

    public function isTransactional(): bool
    {
        // MySQL commits after every DDL statement, so a surrounding transaction cannot roll it back.
        return !$this->platform instanceof AbstractMySQLPlatform;
    }
}
