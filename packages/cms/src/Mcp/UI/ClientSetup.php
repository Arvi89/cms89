<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Process\PhpExecutableFinder;

/**
 * What each common AI app needs to connect, showing only setups that work on this site.
 * Signing in needs only this site's MCP address; a token is the fallback for other apps.
 */
final readonly class ClientSetup
{
    public const string PLACEHOLDER = 'YOUR_CONNECTION_TOKEN';

    public function __construct(
        #[Autowire('%kernel.project_dir%')] private string $project,
        #[Autowire('%kernel.environment%')] private string $environment,
        #[Autowire('%env(default::WSL_DISTRO_NAME)%')] private ?string $distribution,
    ) {
    }

    /**
     * Steps for apps that sign in: paste the address, then allow the app on this site.
     * Claude connects from the internet, so it is left out for a site on this computer.
     *
     * @return list<array{id: string, name: string, steps: list<string>, code: ?string, note: ?string}>
     */
    public function signIn(string $address, bool $local = false): array
    {
        $allow = 'This site opens in your browser: sign in if asked, then choose “Allow”.';
        $apps = [
            [
                'id' => 'claude',
                'name' => 'Claude (web, desktop and mobile)',
                'steps' => [
                    'In Claude, open Customize → Connectors, choose “+ Add”, then “Add custom connector”.',
                    'Paste the address above, choose “Continue”, then “Add”.',
                    'Choose “Connect”. '.$allow,
                ],
                'code' => null,
                'note' => 'On a Team or Enterprise plan, an owner adds the connector first in Organization settings → Connectors.',
            ],
            [
                'id' => 'claude-code',
                'name' => 'Claude Code',
                'steps' => [
                    'Run this once in a terminal.',
                    'In Claude Code, type /mcp, choose cms89 and sign in. '.$allow,
                ],
                'code' => implode(' ', array_map(self::shell(...), ['claude', 'mcp', 'add', '--transport', 'http', '--scope', 'user', 'cms89', $address])),
                'note' => null,
            ],
            [
                'id' => 'cursor',
                'name' => 'Cursor',
                'steps' => [
                    'Add this to ~/.cursor/mcp.json, or under Cursor Settings → MCP → Add new global MCP server.',
                    'When Cursor asks you to sign in to cms89, accept. '.$allow,
                ],
                'code' => self::json(['mcpServers' => ['cms89' => ['url' => $address]]]),
                'note' => null,
            ],
            [
                'id' => 'vscode',
                'name' => 'VS Code',
                'steps' => [
                    'Run “MCP: Open User Configuration” from the Command Palette and add this.',
                    'Start the cms89 server and accept when VS Code asks to sign in. '.$allow,
                ],
                'code' => self::json(['servers' => ['cms89' => ['type' => 'http', 'url' => $address]]]),
                'note' => null,
            ],
            [
                'id' => 'other',
                'name' => 'Other apps',
                'steps' => [
                    'Add a remote MCP server with the address above.',
                    'If the app can sign in, it takes you to this site. '.$allow,
                ],
                'code' => null,
                'note' => 'If the app only accepts a token, use “Connect with a token” below.',
            ],
        ];

        return $local ? array_values(array_filter($apps, static fn (array $app): bool => 'claude' !== $app['id'])) : $apps;
    }

    /**
     * Setups that carry a token, limited to those that work on this site: a request header
     * once /mcp checks tokens, and a server started by an app on the computer the site runs on.
     *
     * @return list<array{id: string, name: string, instructions: string, code: string}>
     */
    public function withToken(string $address, #[\SensitiveParameter] ?string $token, bool $overHttp, bool $local): array
    {
        $token ??= self::PLACEHOLDER;
        $setups = [];
        if ($overHttp) {
            $setups[] = [
                'id' => 'headers',
                'name' => 'Apps that accept a token',
                'instructions' => 'Enter the address, and send the token in an Authorization request header.',
                'code' => $address."\nAuthorization: Bearer ".$token,
            ];
        }
        if (!$local) {
            return $setups;
        }
        $php = in_array(PHP_SAPI, ['cli', 'cli-server'], true) ? PHP_BINARY : ((new PhpExecutableFinder())->find(false) ?: 'php');
        $args = [$this->project.'/bin/console', 'mcp:server', 'cms', '--env='.$this->environment, '--no-debug'];
        $server = ['command' => $php, 'args' => $args, 'env' => ['CMS_MCP_TOKEN' => $token]];
        // Windows apps start the server inside WSL; WSLENV hands the token over without putting it in the arguments.
        $wsl = null === $this->distribution || '' === $this->distribution ? null : [
            'command' => 'wsl.exe',
            'args' => ['--distribution', $this->distribution, '--cd', $this->project, '--exec', $php, ...$args],
            'env' => ['CMS_MCP_TOKEN' => $token, 'WSLENV' => 'CMS_MCP_TOKEN/u'],
        ];
        $setups[] = [
            'id' => 'claude-desktop',
            'name' => 'Claude Desktop',
            'instructions' => 'In Claude Desktop, open Settings → Developer → Edit Config, add this to claude_desktop_config.json, then restart Claude.'.(null === $wsl ? '' : ' This runs the server through WSL from Windows.'),
            'code' => self::json(['mcpServers' => ['cms89' => $wsl ?? $server]]),
        ];
        $setups[] = [
            'id' => 'other',
            'name' => 'Other apps on this computer',
            'instructions' => 'Most apps accept this JSON. Otherwise, enter the same command, arguments and CMS_MCP_TOKEN environment variable.',
            'code' => self::json(['mcpServers' => ['cms89' => $server]]),
        ];

        return $setups;
    }

    /** @param array<string, mixed> $value */
    private static function json(array $value): string
    {
        return json_encode($value, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }

    /** Quotes only what a POSIX shell would split or expand, so the command stays readable. */
    private static function shell(string $argument): string
    {
        return 1 === preg_match('~^[A-Za-z0-9_./=:@%+-]+$~D', $argument) ? $argument : escapeshellarg($argument);
    }
}
