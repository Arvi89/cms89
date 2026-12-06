const areaPattern = /^[a-z][a-zA-Z0-9]{0,39}$/;

export function normalizeSidebar(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return [];
    if (Object.hasOwn(value, 'areas')) {
        if (
            Object.keys(value).length !== 1 ||
            !value.areas ||
            typeof value.areas !== 'object' ||
            Array.isArray(value.areas) ||
            Object.keys(value.areas).length > 8
        )
            return [];
        const areas = {};
        for (const key of Object.keys(value.areas).sort()) {
            const choice = normalizeChoice(value.areas[key]);
            if (!areaPattern.test(key) || !choice || choice.area !== key) return [];
            areas[key] = choice;
        }
        return Object.keys(areas).length ? { areas } : [];
    }
    return normalizeChoice(value) || [];
}

function normalizeChoice(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const mode = value.mode;
    if (mode === 'default') return null;
    if (
        !['none', 'variation'].includes(mode) ||
        typeof value.theme !== 'string' ||
        value.theme.length > 40 ||
        !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value.theme) ||
        typeof value.area !== 'string' ||
        !areaPattern.test(value.area)
    )
        return null;
    const keys = mode === 'variation' ? ['mode', 'theme', 'area', 'variationId'] : ['mode', 'theme', 'area'];
    if (Object.keys(value).some((key) => !keys.includes(key))) return null;
    const result = { mode, theme: value.theme, area: value.area };
    if (mode === 'variation') {
        if (typeof value.variationId !== 'string' || !/^[a-f0-9]{32}$/.test(value.variationId)) return null;
        result.variationId = value.variationId;
    }
    return result;
}

export function sidebarForRegion(value, options, primary = false) {
    const stored = normalizeSidebar(value);
    if (Array.isArray(stored)) return [];
    const names = [options.area, ...(options.aliases || [])];
    if (stored.areas) {
        const key = names.find((name) => Object.hasOwn(stored.areas, name));
        return key ? stored.areas[key] : [];
    }
    // Legacy single choices stay visible when their theme/area is unavailable.
    return names.includes(stored.area) || primary ? stored : [];
}

export function updateSidebarRegion(value, options, choice, multiple = false) {
    const stored = normalizeSidebar(value);
    const next = normalizeSidebar(choice);
    if (!multiple && !stored.areas) return next;
    const areas = Array.isArray(stored) ? {} : stored.areas ? { ...stored.areas } : { [stored.area]: stored };
    for (const area of [options.area, ...(options.aliases || [])]) delete areas[area];
    if (!Array.isArray(next)) {
        if (Object.keys(areas).length >= 8)
            throw new RangeError('Remove unavailable overrides before adding another sidebar exception.');
        areas[options.area] = { ...next, area: options.area };
    }
    return normalizeSidebar({ areas });
}

export function unavailableSidebarAreas(value, regions) {
    const stored = normalizeSidebar(value);
    if (!stored.areas) return [];
    const known = regions.flatMap((region) => [region.area, ...(region.aliases || [])]);
    return Object.keys(stored.areas).filter((area) => !known.includes(area));
}

export function sidebarSelectionKey(value, options = {}) {
    const choice = normalizeSidebar(value);
    if (Array.isArray(choice)) return 'default';
    if (choice.areas) return sidebarSelectionKey(sidebarForRegion(choice, options), options);
    if (
        !options.supported ||
        choice.theme !== options.theme ||
        ![options.area, ...(options.aliases || [])].includes(choice.area)
    )
        return 'unavailable';
    if (choice.mode === 'none') return options.allowNone ? 'none' : 'unavailable';
    return options.allowVariations && (options.variations || []).some((item) => item.id === choice.variationId)
        ? choice.variationId
        : 'unavailable';
}
