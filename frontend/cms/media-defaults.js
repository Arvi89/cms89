import { mediaKind, assetIdFromSource, mediaItemUrl } from './media-picker.js';

export function imageDefaults(item) {
    return {
        src: item.src,
        alt: typeof item.alt === 'string' ? item.alt : '',
        caption: typeof item.caption === 'string' ? item.caption : '',
    };
}

export function galleryDraftFromMedia(items) {
    if (
        !Array.isArray(items) ||
        !items.length ||
        items.length > 20 ||
        items.some((item) => mediaKind(item) !== 'image' || item.archived)
    ) {
        throw new Error('Choose 1 to 20 active images to create a gallery.');
    }
    return { name: '', images: items.map(imageDefaults), layout: 'grid', columns: 3, lightbox: true };
}

// Library previews use a generated variant; saved gallery sources stay canonical.
export function imageThumbnail(image, config = {}) {
    if (image.thumbnailSrc) return image.thumbnailSrc;
    const id = assetIdFromSource(image.src);
    return id && config.mediaThumbnailUrl ? mediaItemUrl(config.mediaThumbnailUrl, id) : image.src;
}
