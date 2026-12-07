<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Platforms\SQLitePlatform;
use Symfony\Component\Process\InputStream;
use Symfony\Component\Process\Process;

/** Real JSON-lines client. Its child process is restricted to the disposable test database. */
final class McpStdioClient
{
    private Process $process;
    private InputStream $input;
    private string $buffer = '';
    private int $id = 0;
    private array $responses = [];
    /** The initialize result: protocol version, capabilities and serverInfo. */
    public private(set) array $server = [];

    public function __construct(string $token, Connection $database)
    {
        $environment = ['CMS_MCP_TOKEN' => $token, 'APP_ENV' => 'test', 'APP_DEBUG' => '0'];
        if ($database->getDatabasePlatform() instanceof SQLitePlatform) {
            $path = (string) ($database->getParams()['path'] ?? '');
            $expected = realpath(dirname(__DIR__, 2).'/var/data_test.db');
            if (false === $expected || realpath($path) !== $expected) {
                throw new \RuntimeException('Refusing to launch MCP against a non-test database.');
            }
            $environment['DATABASE_URL'] = 'sqlite:///'.$path;
        } elseif (!str_ends_with((string) ($database->getParams()['dbname'] ?? ''), '_test')) {
            throw new \RuntimeException('Refusing to launch MCP against a non-test database.');
        }
        // A server database is inherited through DATABASE_URL; the test environment adds "_test".
        $this->input = new InputStream();
        $this->process = new Process([PHP_BINARY, 'bin/console', 'mcp:server', 'cms', '--env=test', '--no-debug', '--no-ansi'], dirname(__DIR__, 2), $environment);
        $this->process->setInput($this->input);
        $this->process->setTimeout(20);
        $this->process->start();
        $this->server = $this->request('initialize', ['protocolVersion' => '2025-11-25', 'capabilities' => new \stdClass(), 'clientInfo' => ['name' => 'cms89-test', 'version' => '1.0']])['result'];
        $this->notify('notifications/initialized');
    }

    public function request(string $method, array $params = []): array
    {
        $id = ++$this->id;
        $this->input->write(json_encode(['jsonrpc' => '2.0', 'id' => $id, 'method' => $method, 'params' => $params ?: new \stdClass()], JSON_THROW_ON_ERROR)."\n");
        $deadline = microtime(true) + 15;
        while (microtime(true) < $deadline) {
            $this->process->checkTimeout();
            $this->buffer .= $this->process->getIncrementalOutput();
            while (false !== ($end = strpos($this->buffer, "\n"))) {
                $line = substr($this->buffer, 0, $end);
                $this->buffer = substr($this->buffer, $end + 1);
                if ('' === trim($line)) {
                    continue;
                }
                $message = json_decode($line, true, flags: JSON_THROW_ON_ERROR);
                if (isset($message['id'])) {
                    $this->responses[$message['id']] = $message;
                }
            }
            if (isset($this->responses[$id])) {
                $response = $this->responses[$id];
                unset($this->responses[$id]);

                return $response;
            }
            if (!$this->process->isRunning()) {
                throw new \RuntimeException('MCP process exited: '.$this->process->getErrorOutput());
            }
            usleep(10000);
        }
        throw new \RuntimeException('MCP response timed out: '.$this->process->getErrorOutput());
    }

    public function notify(string $method): void
    {
        $this->input->write(json_encode(['jsonrpc' => '2.0', 'method' => $method], JSON_THROW_ON_ERROR)."\n");
    }

    public function tool(string $name, array $arguments = []): array
    {
        return $this->request('tools/call', ['name' => $name, 'arguments' => $arguments ?: new \stdClass()]);
    }

    public static function data(array $message): array
    {
        if (isset($message['error'])) {
            throw new \RuntimeException(json_encode($message['error'], JSON_THROW_ON_ERROR));
        }
        if ($message['result']['isError'] ?? false) {
            throw new \RuntimeException(json_encode($message['result']['content'], JSON_THROW_ON_ERROR));
        }
        if (isset($message['result']['structuredContent'])) {
            return $message['result']['structuredContent'];
        }
        foreach ($message['result']['content'] ?? [] as $content) {
            if ('text' === $content['type']) {
                return json_decode($content['text'], true, flags: JSON_THROW_ON_ERROR);
            }
        }
        throw new \RuntimeException('No structured tool output.');
    }

    public function close(): void
    {
        $this->input->close();
        $this->process->stop(1);
    }

    public function __destruct()
    {
        $this->close();
    }
}
