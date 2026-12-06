// The CMS accepts only canonical, authenticated library URLs.
export const isCmsImageSource = (source) =>
    typeof source === 'string' && /^\/media\/images\/[a-f0-9]{64}\.(?:jpg|png|webp)$/.test(source);

export const isCmsFileSource = (source) =>
    typeof source === 'string' && /^\/media\/files\/[a-f0-9]{64}\.pdf$/.test(source);
