import { Mark } from '@tiptap/core';

export const textColors = [
    ['gray', 'Gray', '#687466'],
    ['brown', 'Brown', '#8b6244'],
    ['orange', 'Orange', '#a95b26'],
    ['green', 'Green', '#2f704c'],
    ['blue', 'Blue', '#3169a4'],
    ['purple', 'Purple', '#7952a1'],
    ['red', 'Red', '#b54040'],
    ['pink', 'Pink', '#a5437e'],
];
export const highlightColors = [
    ['gray', 'Gray', '#edf0ea'],
    ['brown', 'Brown', '#efe2d4'],
    ['orange', 'Orange', '#fff0d5'],
    ['yellow', 'Yellow', '#fff2ad'],
    ['green', 'Green', '#e0f1df'],
    ['blue', 'Blue', '#dfedfb'],
    ['purple', 'Purple', '#ece4f7'],
    ['pink', 'Pink', '#fae2ef'],
];
function paletteMark(name, attribute, colors, tag) {
    return Mark.create({
        name,
        addAttributes() {
            return {
                tone: {
                    default: colors[0][0],
                    parseHTML: (element) =>
                        colors.some(([tone]) => tone === element.getAttribute(attribute))
                            ? element.getAttribute(attribute)
                            : colors[0][0],
                    renderHTML: (attrs) => ({ [attribute]: attrs.tone }),
                },
            };
        },
        parseHTML() {
            return [{ tag: tag + '[' + attribute + ']' }];
        },
        renderHTML({ HTMLAttributes }) {
            return [tag, HTMLAttributes, 0];
        },
    });
}
export const TextColor = paletteMark('textColor', 'data-text-color', textColors, 'span');
export const Highlight = paletteMark('highlight', 'data-highlight', highlightColors, 'mark');
export const Superscript = Mark.create({
    name: 'superscript',
    excludes: 'subscript',
    parseHTML() {
        return [{ tag: 'sup' }];
    },
    renderHTML() {
        return ['sup', 0];
    },
});
export const Subscript = Mark.create({
    name: 'subscript',
    excludes: 'superscript',
    parseHTML() {
        return [{ tag: 'sub' }];
    },
    renderHTML() {
        return ['sub', 0];
    },
});
