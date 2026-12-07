<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\UI;

use Cms89\Cms\Content\Contracts\DocumentFormat;
use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Cms89\Cms\Publishing\Domain\DraftPreview;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class PreviewMedia
{
    public function __construct(
        private DocumentFormat $documents,
        private GalleryLibrary $galleries,
        private PreviewLinks $links,
        private UrlGeneratorInterface $urls,
    ) {
    }

    public function ids(DraftPreview $preview): array
    {
        $s = $preview->snapshot;
        $document = $s['document'];
        $ids = $this->documents->imageIds($document);
        $walk = function (array $node) use (&$walk, &$ids): void {
            if (($node['type'] ?? '') === 'gallery' && isset($node['attrs']['galleryId'])) {
                $gallery = $this->galleries->resolve($node['attrs']['galleryId']);
                foreach ($gallery->images ?? [] as $image) {
                    $ids[] = basename($image['src']);
                }
            }
            foreach ($node['content'] ?? [] as $child) {
                $walk($child);
            }
        };
        $walk($document);
        foreach ([$s['featuredImage'] ?? null, $s['seo']['socialImage'] ?? null] as $image) {
            if (is_array($image) && isset($image['src'])) {
                $ids[] = basename($image['src']);
            }
        }

        return array_values(array_unique($ids));
    }

    public function html(DraftPreview $preview, string $html): string
    {
        $map = [];
        foreach ($this->ids($preview) as $id) {
            if (!preg_match('/^[a-f0-9]{64}\.(?:png|jpg|webp|pdf)$/D', $id)) {
                continue;
            }
            $route = str_ends_with($id, '.pdf') ? 'media_file' : 'content_image';
            foreach ([UrlGeneratorInterface::ABSOLUTE_PATH, UrlGeneratorInterface::ABSOLUTE_URL] as $reference) {
                $map[$this->urls->generate($route, ['id' => $id], $reference)] = $this->links->media($preview, $id);
            }
            if (!str_ends_with($id, '.pdf')) {
                foreach ([320, 640, 1280] as $width) {
                    foreach ([UrlGeneratorInterface::ABSOLUTE_PATH, UrlGeneratorInterface::ABSOLUTE_URL] as $reference) {
                        $map[$this->urls->generate('media_image_variant', ['id' => $id, 'width' => $width], $reference)] = $this->links->media($preview, $id, $width);
                    }
                }
            }
        }
        $dom = new \DOMDocument('1.0', 'UTF-8');
        $dom->loadHTML('<?xml encoding="UTF-8">'.$html, LIBXML_NONET | LIBXML_NOERROR | LIBXML_NOWARNING);
        foreach (iterator_to_array($dom->childNodes) as $node) {
            if ($node instanceof \DOMProcessingInstruction) {
                $dom->removeChild($node);
            }
        }
        $xpath = new \DOMXPath($dom);
        foreach ($xpath->query('//@src | //@href | //@srcset | //meta/@content') as $attribute) {
            if (!$attribute instanceof \DOMAttr) {
                continue;
            }
            if ('srcset' === $attribute->name) {
                $parts = [];
                foreach (explode(',', $attribute->value) as $entry) {
                    $tokens = preg_split('/\s+/', trim($entry));
                    if (isset($map[$tokens[0]])) {
                        $tokens[0] = $map[$tokens[0]];
                    }
                    $parts[] = implode(' ', $tokens);
                }
                $attribute->ownerElement->setAttribute($attribute->name, implode(', ', $parts));
            } elseif (isset($map[$attribute->value])) {
                $attribute->ownerElement->setAttribute($attribute->name, $map[$attribute->value]);
            }
        }

        return $dom->saveHTML();
    }
}
