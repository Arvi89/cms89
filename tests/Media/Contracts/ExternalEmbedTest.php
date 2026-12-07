<?php

declare(strict_types=1);

namespace App\Tests\Media\Contracts;

use Cms89\Cms\Media\Contracts\ExternalEmbed;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class ExternalEmbedTest extends KernelTestCase
{
    #[DataProvider('acceptedUrls')]
    public function testProviderUrlsNormalizeIdempotently(string $url, string $provider): void
    {
        $embed = ExternalEmbed::fromUrl($url);
        self::assertSame($provider, $embed->provider);
        self::assertEquals($embed, ExternalEmbed::fromUrl($embed->sourceUrl));
        self::assertSame('mailchimp' === $provider, null === $embed->embedUrl);
        if (str_contains($url, 'widget-vignette')) {
            self::assertStringEndsWith('/widget-vignette', $embed->embedUrl);
        }
    }

    #[DataProvider('rejectedUrls')]
    public function testUntrustedOrMalformedSourcesAreRejected(string $url): void
    {
        $this->expectException(UserFacingError::class);
        ExternalEmbed::fromUrl($url);
    }

    public static function acceptedUrls(): iterable
    {
        foreach (self::fixtures()['valid'] as $case) {
            yield $case['url'] => [$case['url'], $case['provider']];
        }
    }

    public static function rejectedUrls(): iterable
    {
        foreach (self::fixtures()['invalid'] as $index => $url) {
            yield (string) $index => [$url];
        }
    }

    private static function fixtures(): array
    {
        return json_decode(file_get_contents(dirname(__DIR__, 3).'/frontend/editor/tests/fixtures/embed-urls.json'), true, flags: JSON_THROW_ON_ERROR);
    }
}
