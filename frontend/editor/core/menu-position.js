// Place a measured fixed menu beside its trigger while keeping every action reachable.
export function menuPosition(anchor, menu, viewport, gap = 6) {
    const padding = 8;
    const width = Math.min(menu.width, Math.max(0, viewport.width - padding * 2));
    const height = Math.min(menu.height, Math.max(0, viewport.height - padding * 2));
    const below = anchor.bottom + gap;
    const top = below + height <= viewport.height - padding ? below : anchor.top - height - gap;
    return {
        x: Math.max(padding, Math.min(viewport.width - width - padding, anchor.left)),
        y: Math.max(padding, Math.min(viewport.height - height - padding, top)),
    };
}
