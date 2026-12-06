<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\EditorialReview\Domain\ReviewUnavailable;
use Cms89\EditorialReview\Infrastructure\Ai\DraftReviewer;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

final class EditorialDraftReviewerTest extends KernelTestCase
{
    private const FINDING = ['quote' => 'soon', 'reason' => 'The date is unclear.', 'suggestion' => 'Give an opening date.'];

    #[DataProvider('providers')]
    public function testStructuredFindingsAreGroundedInTheDraft(string $provider, string $model): void
    {
        $request = null;
        $timeouts = [];
        $http = (new MockHttpClient(function (string $method, string $url, array $options) use ($provider, $model, &$request, &$timeouts): MockResponse {
            $request = json_decode($options['body'], true, flags: JSON_THROW_ON_ERROR);
            $timeouts = ['timeout' => $options['timeout'], 'max_duration' => $options['max_duration']];

            return $this->reply($provider, json_encode(['findings' => [self::FINDING]], JSON_THROW_ON_ERROR), model: $model);
        }))->withOptions(['timeout' => 15, 'max_duration' => 25]);
        $findings = (new DraftReviewer($http))->review($provider, $model, 'sk-local-test-fixture', 'We open soon.');
        self::assertSame([self::FINDING], $findings);
        self::assertNotNull($request);
        self::assertArrayNotHasKey('tools', $request);
        if ('mistral-large-latest' === $model) {
            self::assertSame($model, $request['model']);
            self::assertSame('low', $request['reasoning_effort'] ?? null);
            self::assertGreaterThan(2048, $request['max_tokens']);
            self::assertSame(['timeout' => 60.0, 'max_duration' => 60.0], $timeouts);
        } elseif ('mistral' === $provider) {
            self::assertArrayNotHasKey('reasoning_effort', $request);
        }
        if ('openai' === $provider) {
            self::assertFalse($request['store']);
        }
        $format = match ($provider) {
            'openai' => $request['text']['format'],
            'anthropic' => $request['output_config']['format'],
            default => $request['response_format']['json_schema'],
        };
        self::assertSame(['quote', 'reason', 'suggestion'], $format['schema']['properties']['findings']['items']['required']);
    }

    public static function providers(): iterable
    {
        yield 'OpenAI' => ['openai', 'gpt-4o-mini'];
        yield 'Anthropic' => ['anthropic', 'claude-haiku-4-5'];
        yield 'Mistral' => ['mistral', 'mistral-small-latest'];
        yield 'Mistral Large reasoning reply' => ['mistral', 'mistral-large-latest'];
    }

    #[DataProvider('invalidOutput')]
    public function testMalformedIncompleteOrUngroundedOutputFails(string $content, string $finish = 'stop', string $model = 'mistral-small-latest'): void
    {
        $http = new MockHttpClient($this->reply('mistral', $content, $finish, $model));
        $this->expectException(ReviewUnavailable::class);
        (new DraftReviewer($http))->review('mistral', $model, 'local-test-key', 'We open soon.');
    }

    public static function invalidOutput(): iterable
    {
        yield 'missing findings' => ['{}'];
        yield 'missing suggestion' => ['{"findings":[{"quote":"soon","reason":"Unclear."}]}'];
        yield 'ungrounded' => ['{"findings":[{"quote":"eventually","reason":"Unclear.","suggestion":"Give a date."}]}'];
        yield 'incomplete' => ['{"findings":[]}', 'length'];
        yield 'truncated Mistral Large reasoning reply' => ['{"findings":[]}', 'length', 'mistral-large-latest'];
        yield 'refusal' => ['Unable to assess this draft.'];
    }

    private function reply(string $provider, string $text, string $finish = 'stop', string $model = 'mistral-small-latest'): MockResponse
    {
        $reply = match ($provider) {
            'openai' => [
                'id' => 'resp_test', 'object' => 'response', 'status' => 'completed',
                'output' => [['id' => 'msg_test', 'type' => 'message', 'role' => 'assistant', 'status' => 'completed', 'content' => [['type' => 'output_text', 'text' => $text, 'annotations' => []]]]],
                'usage' => ['input_tokens' => 10, 'output_tokens' => 20, 'total_tokens' => 30],
            ],
            'anthropic' => [
                'id' => 'msg_test', 'type' => 'message', 'role' => 'assistant', 'stop_reason' => 'end_turn',
                'content' => [['type' => 'text', 'text' => $text]], 'usage' => ['input_tokens' => 10, 'output_tokens' => 20],
            ],
            default => [
                'id' => 'completion_test', 'model' => 'mistral-small-latest',
                'choices' => [['index' => 0, 'message' => ['role' => 'assistant', 'content' => $text], 'finish_reason' => $finish]],
                'usage' => ['prompt_tokens' => 10, 'completion_tokens' => 20, 'total_tokens' => 30],
            ],
        };
        if ('mistral-large-latest' === $model) {
            $reply['model'] = 'mistral-large-4-0';
            $reply['choices'][0]['message']['content'] = [
                ['type' => 'thinking', 'thinking' => [['type' => 'text', 'text' => 'Examine the passage before choosing a finding.']]],
                ['type' => 'text', 'text' => $text],
            ];
        }

        return new MockResponse(json_encode($reply, JSON_THROW_ON_ERROR), ['response_headers' => ['content-type: application/json']]);
    }
}
