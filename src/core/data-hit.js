import { rangeReduceIf } from "./helper.js";

// Pixel-to-cell lookup follows the frozen legacy Be helpers. The caller data
// object remains the owner of rows, cols, merges, freeze and cellRect.
export function hitRow(data, y, scrollY) {
    const rows = data.rows;
    const frozen = data.freezeTotalHeight();
    let height = rows.height;
    if (frozen + rows.height < y) {
        height -= scrollY;
    }
    const exceptRowSet = data.exceptRowSet;
    let row = 0;
    let total = height;
    let rowHeight = rows.height;
    for (; row < rows.len && !(total > y); row += 1) {
        if (!exceptRowSet.has(row)) {
            total += rowHeight = rows.getHeight(row);
        }
    }
    if ((total -= rowHeight) <= 0) {
        return { ri: -1, top: 0, height: rowHeight };
    }
    return { ri: row - 1, top: total, height: rowHeight };
}

export function hitCol(data, x, scrollX) {
    const cols = data.cols;
    const frozen = data.freezeTotalWidth();
    let start = cols.indexWidth;
    if (frozen + cols.indexWidth < x) {
        start -= scrollX;
    }
    const reduced = rangeReduceIf(0, cols.len, start, cols.indexWidth, x, function(index) {
        return cols.getWidth(index);
    });
    const [ci, left, width] = reduced;
    if (left < 0) {
        return { ci: -1, left: 0, width: cols.indexWidth };
    }
    return { ci: ci - 1, left: left, width: width };
}

export function getCellRectByXY(data, x, y) {
    const scroll = data.scroll;
    const merges = data.merges;
    const rows = data.rows;
    const cols = data.cols;
    const locatedRow = hitRow(data, y, scroll.y);
    let ri = locatedRow.ri;
    let top = locatedRow.top;
    let height = locatedRow.height;
    const locatedCol = hitCol(data, x, scroll.x);
    let ci = locatedCol.ci;
    let left = locatedCol.left;
    let width = locatedCol.width;
    if (ci === -1) {
        width = cols.totalWidth();
    }
    if (ri === -1) {
        height = rows.totalHeight();
    }
    if (ri >= 0 || ci >= 0) {
        const merge = merges.getFirstIncludes(ri, ci);
        if (merge) {
            ri = merge.sri;
            ci = merge.sci;
            const rect = data.cellRect(ri, ci);
            left = rect.left;
            top = rect.top;
            width = rect.width;
            height = rect.height;
        }
    }
    return { ri, ci, left, top, width, height };
}

export function getCellPositionByXy(data, x, y) {
    const scroll = data.scroll;
    const merges = data.merges;
    const rows = data.rows;
    const cols = data.cols;
    const locatedRow = hitRow(data, y, scroll.y);
    let ri = locatedRow.ri;
    let top = locatedRow.top;
    let height = locatedRow.height;
    const locatedCol = hitCol(data, x, scroll.x);
    let ci = locatedCol.ci;
    let left = locatedCol.left;
    let width = locatedCol.width;
    if (ci === -1) {
        width = cols.totalWidth();
    }
    if (ri === -1) {
        height = rows.totalHeight();
    }
    if (ri >= 0 || ci >= 0) {
        const merge = merges.getFirstIncludes(ri, ci);
        if (merge) {
            ri = merge.sri;
            ci = merge.sci;
            const rect = data.cellRect(ri, ci);
            left = rect.left;
            top = rect.top;
            width = rect.width;
            height = rect.height;
            if (data.settings.readOnly == 0) {
                top += 25;
                left += 60;
            }
        }
    }
    return { ri, ci, left, top, width, height };
}
