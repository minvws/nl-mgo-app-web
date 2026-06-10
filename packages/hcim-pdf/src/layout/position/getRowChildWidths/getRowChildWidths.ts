import type { GroupColumnWidth } from '../../../types/index.js';

function hasValidColumnWidths(
    columnWidths: GroupColumnWidth[] | undefined,
    childCount: number
): columnWidths is GroupColumnWidth[] {
    if (!columnWidths || columnWidths.length !== childCount) {
        return false;
    }

    return columnWidths.every(
        (columnWidth) =>
            columnWidth === 'fill' ||
            (Number.isFinite(columnWidth) && typeof columnWidth === 'number' && columnWidth > 0)
    );
}

export function getRowChildWidths(
    contentWidth: number,
    childCount: number,
    columnWidths?: GroupColumnWidth[]
): number[] {
    if (childCount <= 0) {
        return [];
    }

    const fallbackWidth = contentWidth / childCount;
    if (!hasValidColumnWidths(columnWidths, childCount)) {
        return Array.from({ length: childCount }, () => fallbackWidth);
    }

    const fixedWidth = columnWidths.reduce<number>(
        (sum, columnWidth) => sum + (typeof columnWidth === 'number' ? columnWidth : 0),
        0
    );
    const fillColumnCount = columnWidths.filter((columnWidth) => columnWidth === 'fill').length;
    const remainingWidth = Math.max(0, contentWidth - fixedWidth);
    const fillWidth = fillColumnCount > 0 ? remainingWidth / fillColumnCount : 0;

    return columnWidths.map((columnWidth) => (columnWidth === 'fill' ? fillWidth : columnWidth));
}
