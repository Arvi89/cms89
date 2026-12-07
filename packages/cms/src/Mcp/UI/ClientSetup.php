<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Process\PhpExecutableFinder;

final readonly class ClientSetup
{
    public function __construct(
        #[Autowire('%kernel.project_dir%')] private string $project,
        #[Autowire('%kernel.environment%')] private string $environment,
        #[Autowire('%env(default::WSL_DISTRO_NAME)%')] private ?string $distribution,
    ) {
    }

    public function configurations(?string $token = null): array
    {
        $php = in_array(PHP_SAPI, ['cli', 'cli-server'], true) ? PHP_BINARY : ((new PhpExecutableFinder())->find(false) ?: 'php');
        $args = [$this->project.'/bin/console', 'mcp:server', 'cms', '--env='.$this->environment, '--no-debug'];
        $env = ['CMS_MCP_TOKEN' => $token ?? 'YOUR_CONNECTION_TOKEN'];
        $items = [];
        if (null !== $this->distribution && '' !== $this->distribution) {
            $items['Windows client (WSL)'] = ['command' => 'wsl.exe', 'args' => ['--distribution', $this->distribution, '--cd', $this->project, '--exec', $php, ...$args], 'env' => [...$env, 'WSLENV' => 'CMS_MCP_TOKEN/u']];
        }
        $items['Local PHP client'] = ['command' => $php, 'args' => $args, 'env' => $env];

        return array_map(static fn (array $server): string => json_encode(['mcpServers' => ['cms89' => $server]], JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), $items);
    }
}
