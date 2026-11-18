<?php

declare(strict_types=1);

namespace App\Tests\Support;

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

    public function __construct(string $token, string $databasePath)
    {
        $expected = realpath(dirname(__DIR__, 2).'/var/data_test.db');
        if (false === $expected || realpath($databasePath) !== $expected) {
            throw new \RuntimeException('Refusing to launch MCP against a non-test database.');
        }
        $this->input = new InputStream();
        $this->process = new Process([PHP_BINARY, 'bin/console', 'mcp:server', 'cms', '--env=test', '--no-debug', '--no-ansi'], dirname(__DIR__, 2), ['CMS_MCP_TOKEN' => $token, 'DATABASE_URL' => 'sqlite:///'.$databasePath, 'APP_ENV' => 'test', 'APP_DEBUG' => '0']);
        $this->process->setInput($this->input);
        $this->process->setTimeout(20);
        $this->process->start();
        $this->request('initialize', ['protocolVersion' => '2025-11-25', 'capabilities' => new \stdClass(), 'clientInfo' => ['name' => 'cms89-test', 'version' => '1.0']]);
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
