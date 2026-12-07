<?php

declare(strict_types=1);

namespace App\Tests\Content\Application;

use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

final class DocumentFormatTest extends KernelTestCase
{
    public function testOtherModulesUseTheSameSafeFormatAndImageIdentity(): void
    {
        self::bootKernel();
        $format = self::getContainer()->get(DocumentFormat::class);
        $id = str_repeat('a', 64).'.png';
        $image = ['type' => 'image', 'attrs' => ['src' => '/media/images/'.$id, 'alt' => 'A picture']];
        $document = [
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => '<script>Text only</script>']]],
                $image, $image,
            ],
        ];
        $normalized = $format->normalize($document);
        self::assertSame($normalized, $format->normalize($normalized));
        self::assertStringContainsString('<script>Text only</script>', $format->plainText($normalized));
        self::assertSame([$id], $format->imageIds($normalized));
        $document['content'][1]['attrs']['src'] = 'https://external.example/image.png';
        $this->expectException(UserFacingError::class);
        $format->imageIds($document);
    }
}
