<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Process\PhpExecutableFinder;

/**
 * Ready-to-paste setup for the common MCP clients, with this site's PHP, paths and environment.
 * Each client keeps its servers in a different shape, so each gets its own snippet.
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

    /** @return list<array{id: string, name: string, instructions: string, code: string}> */
    public function clients(#[\SensitiveParameter] ?string $token = null): array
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

        return [
            [
                'id' => 'claude-desktop',
                'name' => 'Claude Desktop',
                'instructions' => 'In Claude Desktop, open Settings → Developer → Edit Config, add this to claude_desktop_config.json, then restart Claude.'.$onWindows,
                'code' => self::json(['mcpServers' => ['cms89' => $desktop]]),
            ],
            [
                'id' => 'claude-code',
                'name' => 'Claude Code',
                'instructions' => 'Run this once in a terminal on this computer. Claude Code saves the server, token included, for all your projects.',
                'code' => implode(' ', array_map(self::shell(...), ['claude', 'mcp', 'add', '--transport', 'stdio', '--scope', 'user', '--env', 'CMS_MCP_TOKEN='.$token, 'cms89', '--', $php, ...$args])),
            ],
            [
                'id' => 'cursor',
                'name' => 'Cursor',
                'instructions' => 'Add this to ~/.cursor/mcp.json, or under Cursor Settings → MCP → Add new global MCP server.'.$onWindows,
                'code' => self::json(['mcpServers' => ['cms89' => $desktop]]),
            ],
            [
                'id' => 'vscode',
                'name' => 'VS Code',
                'instructions' => 'Run “MCP: Open User Configuration” from the Command Palette and add this. Keep it out of a workspace .vscode/mcp.json that you commit.'.$onWindows,
                'code' => self::json(['servers' => ['cms89' => ['type' => 'stdio', ...$desktop]]]),
            ],
            [
                'id' => 'other',
                'name' => 'Other clients',
                'instructions' => 'Most clients accept this JSON. Otherwise, enter the same command, arguments and CMS_MCP_TOKEN environment variable.',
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
