<?php

declare(strict_types=1);

namespace App\Tests\Media\Contracts;

use Cms89\Cms\Media\Contracts\ExternalVideo;
use Cms89\Cms\Shared\Error\UserFacingError;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class ExternalVideoTest extends KernelTestCase
{
    #[DataProvider('supportedLinks')]
    public function testProviderLinksBecomeCanonicalReusableSourcesAndSafeEmbedUrls(string $url, string $provider, string $source, string $embed): void
    {
        $video = ExternalVideo::fromUrl($url);
        self::assertSame($provider, $video->provider);
        self::assertSame($source, $video->sourceUrl);
        self::assertSame($embed, $video->embedUrl);
        self::assertEquals($video, ExternalVideo::fromUrl($source), 'Canonicalizing a reusable source must be stable.');
    }

    public static function supportedLinks(): iterable
    {
        $id = 'dQw4w9WgXcQ';
        $youtube = ['youtube', 'https://www.youtube.com/watch?v='.$id, 'https://www.youtube-nocookie.com/embed/'.$id];
        foreach ([
            'https://www.youtube.com/watch?v='.$id.'&si=tracking',
            'http://youtube.com/watch?v='.$id,
            'youtu.be/'.$id.'?si=tracking',
            'https://m.youtube.com/shorts/'.$id,
            'https://youtube.com/live/'.$id,
            'https://www.youtube-nocookie.com/embed/'.$id,
        ] as $url) {
            yield $url => [$url, ...$youtube];
        }
        yield 'public Vimeo' => ['https://vimeo.com/76979871', 'vimeo', 'https://vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'];
        yield 'Vimeo player' => ['https://player.vimeo.com/video/76979871?autoplay=1', 'vimeo', 'https://vimeo.com/76979871', 'https://player.vimeo.com/video/76979871'];
        yield 'unlisted path' => ['https://vimeo.com/76979871/ABCDEF1234', 'vimeo', 'https://vimeo.com/76979871/abcdef1234', 'https://player.vimeo.com/video/76979871?h=abcdef1234'];
        yield 'unlisted player' => ['https://player.vimeo.com/video/76979871?h=abcdef1234&autoplay=1', 'vimeo', 'https://vimeo.com/76979871/abcdef1234', 'https://player.vimeo.com/video/76979871?h=abcdef1234'];
    }

    #[DataProvider('unsupportedLinks')]
    public function testOtherHostsMarkupMalformedTokensAndAuthorityTricksAreRejected(string $url): void
    {
        $this->expectException(UserFacingError::class);
        ExternalVideo::fromUrl($url);
    }

    public static function unsupportedLinks(): iterable
    {
        foreach ([
            '', '<iframe src="https://youtube.com/embed/dQw4w9WgXcQ"></iframe>',
            'javascript:alert(1)', 'file:///tmp/video', 'https://example.com/watch?v=dQw4w9WgXcQ',
            'https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ',
            'https://youtube.com@evil.test/watch?v=dQw4w9WgXcQ',
            'https://user:pass@youtube.com/watch?v=dQw4w9WgXcQ',
            'https://youtube.com:8443/watch?v=dQw4w9WgXcQ',
            'https://youtube.com/watch?v[]=dQw4w9WgXcQ',
            'https://youtube.com/watch?v=short',
            'https://youtube.com/playlist?list=PL123',
            "https://youtu.be/dQw4w9WgXcQ\n?x=1",
            'https://youtu.be/dQw4w9WgXcQ\\@evil.test',
            'https://vimeo.com/76979871?h[]=abcdef1234',
            'https://vimeo.com/76979871?h=not-a-hash',
            'https://vimeo.com/0',
            'https://vimeo.com/channels/staffpicks',
        ] as $url) {
            yield ('' === $url ? 'blank' : $url) => [$url];
        }
    }
}
