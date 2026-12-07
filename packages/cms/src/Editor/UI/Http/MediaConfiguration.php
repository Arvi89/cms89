<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Core\Authorization\AuthorizationCheckerInterface;
use Symfony\Component\Security\Csrf\CsrfTokenManagerInterface;

final readonly class MediaConfiguration
{
    public function __construct(
        private UrlGeneratorInterface $urls,
        private CsrfTokenManagerInterface $csrf,
        private CurrentIdentity $identity,
        private AuthorizationCheckerInterface $authorization,
    ) {
    }

    public function values(): array
    {
        $administrator = $this->authorization->isGranted('ROLE_ADMIN');

        return [
            'siteSettingsUrl' => $administrator ? $this->urls->generate('admin_site_settings') : null,
            'patternsUrl' => $this->urls->generate('admin_patterns_api'),
            'patternEditUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_pattern_edit', ['id' => str_repeat('0', 32)])),
            'themeAreasUrl' => $administrator ? str_replace('evergreen', '{id}', $this->urls->generate('admin_theme_areas', ['id' => 'evergreen'])) : null,
            'patternsAdminUrl' => $this->urls->generate('admin_patterns'),
            'csrf' => $this->csrf->getToken('page_editor')->getValue(),
            'mediaSessionUrl' => $this->urls->generate('admin_editor_session'),
            'mediaAccountId' => $this->identity->id(),
            'mediaUploadUrl' => $this->urls->generate('admin_media_upload'),
            'mediaVideoUrl' => $this->urls->generate('admin_media_video_create'),
            'mediaItemUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('admin_media_item', ['id' => str_repeat('0', 64).'.png'])),
            'imageUploadUrl' => $this->urls->generate('admin_editor_image_upload'),
            'mediaThumbnailUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('media_image_variant', ['id' => str_repeat('0', 64).'.png', 'width' => 320])),
            'mediaLibraryUrl' => $this->urls->generate('admin_media_library'),
            'galleryLibraryUrl' => $this->urls->generate('admin_media_galleries'),
            'galleryItemUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_media_gallery', ['id' => str_repeat('0', 32)])),
            'galleryArchiveUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_media_gallery_archive', ['id' => str_repeat('0', 32)])),
            'galleryRestoreUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_media_gallery_restore', ['id' => str_repeat('0', 32)])),
            'galleriesAdminUrl' => $this->urls->generate('admin_media_index', ['view' => 'galleries']),
            'galleryEditUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_media_index', ['view' => 'galleries', 'gallery' => str_repeat('0', 32)])),

            'mediaFoldersUrl' => $this->urls->generate('admin_media_folders'),
            'mediaFolderUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_media_folder', ['id' => str_repeat('0', 32)])),
            'mediaMoveUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('admin_media_move', ['id' => str_repeat('0', 64).'.png'])),
            'mediaMetadataUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('admin_media_metadata', ['id' => str_repeat('0', 64).'.png'])),
            'mediaArchiveUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('admin_media_archive', ['id' => str_repeat('0', 64).'.png'])),
            'mediaRestoreUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('admin_media_restore', ['id' => str_repeat('0', 64).'.png'])),
            'mediaDeleteUrl' => str_replace(str_repeat('0', 64).'.png', '{id}', $this->urls->generate('admin_media_delete', ['id' => str_repeat('0', 64).'.png'])),
            'mediaBatchUrl' => $this->urls->generate('admin_media_batch'),
            'postEditUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_post_editor_edit', ['id' => str_repeat('0', 32)])),
            'pageEditUrl' => str_replace(str_repeat('0', 32), '{id}', $this->urls->generate('admin_editor_edit', ['id' => str_repeat('0', 32)])),
        ];
    }
}
