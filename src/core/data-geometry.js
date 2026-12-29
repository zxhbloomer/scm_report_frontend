import { CellRange } from "./cell-range.js";
import { rangeReduceIf } from "./helper.js";

export function xyInSelectedRect(data, x, y, isFixed = false) {
    const rect = data.getSelectedRect();
    const { left, top, width, height } = rect;
    const leftPoint = isFixed ? x : x - data.cols.indexWidth;
    const topPoint = y - data.rows.height;
    return leftPoint > left && leftPoint < left + width && topPoint > top && topPoint < top + height;
}

export function getSelectedRect(data) {
    return data.getRect(data.selector.range);
}

export function getClipboardRect(data) {
    const clipboard = data.clipboard;
    if (clipboard.isClear()) {
        return { left: -100, top: -100 };
    }
    return data.getRect(clipboard.range);
}

export function getRCPosition(data, row, col) {
    const scroll = data.scroll;
    const rows = data.rows;
    const cols = data.cols;
    const exceptRowSet = data.exceptRowSet;
    const x = cols.sumWidth(0, col);
    const y = rows.sumHeight(0, row, exceptRowSet);
    let left = x - scroll.x;
    let top = y - scroll.y;
    const frozenHeight = data.freezeTotalHeight();
    const frozenWidth = data.freezeTotalWidth();
    if (frozenWidth > 0 && frozenWidth > x) {
        left = x;
    }
    if (frozenHeight > 0 && frozenHeight > y) {
        top = y;
    }
    return { left: left + 60, top: top + 25, row, col };
}

export function getSelectRect(data) {
    if (data.settings.readOnly === true) {
        const area = data.area;
        const { sri, sci, eri, eci, width, height } = area;
        return new CellRange(sri, sci, eri, eci, width, height);
    }
    const selector = data.selector;
    const exceptRowSet = data.exceptRowSet;
    const rows = data.rows;
    const cols = data.cols;
    const range = selector.range;
    const { sri, sci, eri, eci } = range;
    if (sri == 0 && sci == 0 && eri == 0 && eci == 0) {
        return false;
    }
    const height = rows.sumHeight(sri, eri + 1, exceptRowSet);
    const width = cols.sumWidth(sci, eci + 1);
    return new CellRange(sri, sci, eri, eci, width, height);
}

export function getSelectArea(data) {
    const selector = data.selector;
    const exceptRowSet = data.exceptRowSet;
    const rows = data.rows;
    const cols = data.cols;
    const range = selector.range;
    const { sri, sci, eri, eci } = range;
    if (sri == 0 && sci == 0 && eri == 0 && eci == 0) {
        return false;
    }
    const height = rows.sumHeight(sri, eri + 1, exceptRowSet);
    return { sri, sci, eri, eci, width: cols.sumWidth(sci, eci + 1), height };
}

export function getAllCellRange(data, { sri, sci, eri, eci, width, height }) {
    return new CellRange(sri, sci, eri, eci, width, height);
}

export function getRect(data, range) {
    const scroll = data.scroll;
    const rows = data.rows;
    const cols = data.cols;
    const exceptRowSet = data.exceptRowSet;
    const { sri, sci, eri, eci } = range;
    if (sri < 0 && sci < 0) {
        return { left: 0, l: 0, top: 0, t: 0, scroll };
    }
    const x = cols.sumWidth(0, sci);
    const y = rows.sumHeight(0, sri, exceptRowSet);
    const height = rows.sumHeight(sri, eri + 1, exceptRowSet);
    const width = cols.sumWidth(sci, eci + 1);
    let left = x - scroll.x;
    let top = y - scroll.y;
    const frozenHeight = data.freezeTotalHeight();
    const frozenWidth = data.freezeTotalWidth();
    if (frozenWidth > 0 && frozenWidth > x) {
        left = x;
    }
    if (frozenHeight > 0 && frozenHeight > y) {
        top = y;
    }
    return { l: x, t: y, left, top, height, width, scroll };
}

export function scrollx(data, index, callback) {
    const scroll = data.scroll;
    const freeze = data.freeze;
    const cols = data.cols;
    const [, frozenCols] = freeze;
    const reduced = rangeReduceIf(frozenCols, cols.len, 0, 0, index, function(col) {
        return cols.getWidth(col);
    });
    const [ci, x, width] = reduced;
    let nextX = x;
    if (index > 0) {
        nextX += width;
    }
    if (scroll.x !== nextX) {
        scroll.ci = index > 0 ? ci : 0;
        scroll.x = nextX;
        callback();
    }
}

export function scrolly(data, index, callback) {
    const scroll = data.scroll;
    const freeze = data.freeze;
    const rows = data.rows;
    const [frozenRows] = freeze;
    const reduced = rangeReduceIf(frozenRows, rows.len, 0, 0, index, function(row) {
        return rows.getHeight(row);
    });
    const [ri, y, height] = reduced;
    let nextY = y;
    if (index > 0) {
        nextY += height;
    }
    if (scroll.y !== nextY) {
        scroll.ri = index > 0 ? ri : 0;
        scroll.y = nextY;
        callback();
    }
}

export function cellRect(data, row, col, rightBoundary) {
    const rows = data.rows;
    const cols = data.cols;
    const left = cols.sumWidth(0, col);
    const top = rows.sumHeight(0, row);
    const cell = rows.getCell(row, col);
    let width = cols.getWidth(col);
    let height = rows.getHeight(row);
    if (cell !== null && cell.merge) {
        const [rowSpan, initialColSpan] = cell.merge;
        let colSpan = initialColSpan;
        if (rightBoundary) {
            while (Number(col) + colSpan > Number(rightBoundary)) {
                colSpan--;
            }
        }
        if (rowSpan > 0) {
            for (let i = 1; i <= rowSpan; i += 1) {
                height += rows.getHeight(parseInt(row) + i);
            }
        }
        if (colSpan > 0) {
            for (let i = 1; i <= colSpan; i += 1) {
                width += cols.getWidth(parseInt(col) + i);
            }
        }
    }
    return { left, top, width, height, cell, ri: row, ci: col };
}
