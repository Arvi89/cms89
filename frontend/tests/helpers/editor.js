// Open the toolbar's Insert picker and choose a block by its visible name, as a writer would.
export async function insertBlock(target, label, settle) {
    target.querySelector('button[aria-label="Insert block"]').click();
    await settle();
    const choice = insertChoices(target).find((button) => button.querySelector('strong').textContent === label);
    if (!choice) throw new Error('The Insert picker has no "' + label + '" block.');
    choice.click();
    await settle();
}

export const insertChoices = (target) => [...target.querySelectorAll('.action-picker [role="menuitem"]')];
