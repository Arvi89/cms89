// Workspace preferences belong to this browser, not to a page's published content.
const settingsKey = 'cms89.editor.settings';

export function readEditorSettings() {
    try {
        return globalThis.localStorage.getItem(settingsKey) !== 'hidden';
    } catch {
        return true;
    }
}

export function rememberEditorSettings(open) {
    try {
        globalThis.localStorage.setItem(settingsKey, open ? 'shown' : 'hidden');
    } catch {
        /* Editing remains available when browser storage is blocked. */
    }
}
