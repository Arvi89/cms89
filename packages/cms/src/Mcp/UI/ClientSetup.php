<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Process\PhpExecutableFinder;

/**
 * What each common AI app needs to connect. Signing in needs only this site's MCP address;
 * a token is the fallback for apps without sign-in and for running the server locally.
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
     *
     * @return list<array{id: string, name: string, steps: list<string>, code: ?string, note: ?string}>
     */
    public function signIn(string $address): array
    {
        $allow = 'This site opens in your browser: sign in if asked, then choose “Allow”.';

        return [
            [
                'id' => 'claude',
                'name' => 'Claude (web, desktop and mobile)',
                'steps' => [
                    'In Claude, open Customize → Connectors, choose “+ Add”, then “Add custom connector”.',
                    'Paste the address above, choose “Continue”, then “Add”.',
                    'Choose “Connect”. '.$allow,
                ],
                'code' => null,
                'note' => 'Free plans can add one custom connector. On Team and Enterprise plans, an owner adds it first under Organization settings → Connectors; everyone then chooses “Connect”. Claude reaches your site from the internet, so it must be public and use HTTPS.',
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
                    'Start the cms89 server and accept when VS Code asks to authenticate. '.$allow,
                ],
                'code' => self::json(['servers' => ['cms89' => ['type' => 'http', 'url' => $address]]]),
                'note' => null,
            ],
            [
                'id' => 'other',
                'name' => 'Other apps',
                'steps' => [
                    'Add a remote MCP server (Streamable HTTP) with the address above.',
                    'If the app supports signing in (OAuth), it takes you to this site. '.$allow,
                ],
                'code' => null,
                'note' => 'For an app that only accepts a token, use “Connect with a token” below.',
            ],
        ];
    }

    /**
     * Setups that carry a token: request headers for apps without sign-in, and a local
     * STDIO server for apps on the computer this site runs on.
     *
     * @return list<array{id: string, name: string, instructions: string, code: string}>
     */
    public function withToken(string $address, #[\SensitiveParameter] ?string $token = null): array
    {
        $token ??= self::PLACEHOLDER;
        $php = in_array(PHP_SAPI, ['cli', 'cli-server'], true) ? PHP_BINARY : ((new PhpExecutableFinder())->find(false) ?: 'php');
        $args = [$this->project.'/bin/console', 'mcp:server', 'cms', '--env='.$this->environment, '--no-debug'];
        $local = ['command' => $php, 'args' => $args, 'env' => ['CMS_MCP_TOKEN' => $token]];
        // Windows apps start the server inside WSL; WSLENV hands the token over without putting it in the arguments.
        $wsl = null === $this->distribution || '' === $this->distribution ? null : [
            'command' => 'wsl.exe',
            'args' => ['--distribution', $this->distribution, '--cd', $this->project, '--exec', $php, ...$args],
            'env' => ['CMS_MCP_TOKEN' => $token, 'WSLENV' => 'CMS_MCP_TOKEN/u'],
        ];
        $desktop = $wsl ?? $local;
        $onWindows = null === $wsl ? '' : ' This runs the server through WSL from Windows.';
        $onThisComputer = 'Only for an app on the computer this site runs on (the paths below are this computer’s).';

        return [
            [
                'id' => 'headers',
                'name' => 'Apps that accept a token',
                'instructions' => 'Enter the address, and send the token in an Authorization request header. In Claude’s “Add custom connector”, for example, put this header under request headers.',
                'code' => $address."\nAuthorization: Bearer ".$token,
            ],
            [
                'id' => 'claude-desktop',
                'name' => 'Claude Desktop on this computer',
                'instructions' => $onThisComputer.' In Claude Desktop, open Settings → Developer → Edit Config, add this to claude_desktop_config.json, then restart Claude.'.$onWindows,
                'code' => self::json(['mcpServers' => ['cms89' => $desktop]]),
            ],
            [
                'id' => 'claude-code',
                'name' => 'Claude Code on this computer',
                'instructions' => $onThisComputer.' Run this once in a terminal. Claude Code saves the server, token included, for all your projects.',
                'code' => implode(' ', array_map(self::shell(...), ['claude', 'mcp', 'add', '--transport', 'stdio', '--scope', 'user', '--env', 'CMS_MCP_TOKEN='.$token, 'cms89', '--', $php, ...$args])),
            ],
            [
                'id' => 'cursor',
                'name' => 'Cursor on this computer',
                'instructions' => $onThisComputer.' Add this to ~/.cursor/mcp.json, or under Cursor Settings → MCP → Add new global MCP server.'.$onWindows,
                'code' => self::json(['mcpServers' => ['cms89' => $desktop]]),
            ],
            [
                'id' => 'vscode',
                'name' => 'VS Code on this computer',
                'instructions' => $onThisComputer.' Run “MCP: Open User Configuration” from the Command Palette and add this. Keep it out of a workspace .vscode/mcp.json that you commit.'.$onWindows,
                'code' => self::json(['servers' => ['cms89' => ['type' => 'stdio', ...$desktop]]]),
            ],
            [
                'id' => 'other',
                'name' => 'Other apps on this computer',
                'instructions' => $onThisComputer.' Most apps accept this JSON. Otherwise, enter the same command, arguments and CMS_MCP_TOKEN environment variable.',
                'code' => self::json(['mcpServers' => ['cms89' => $local]]),
            ],
        ];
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
