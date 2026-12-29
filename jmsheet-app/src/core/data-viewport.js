import { CellRange } from "./cell-range.js";

// Native port of Be's freeze, viewport-size and visible-range methods.
// The caller remains the data owner; mutation still enters its changeData hook.
export function freezeIsActive(data) {
    const [frozenRows, frozenCols] = data.freeze;
    return frozenRows > 0 || frozenCols > 0;
}

export function setFreeze(data, frozenRows, frozenCols) {
    data.changeData(function () {
        data.freeze = [frozenRows, frozenCols];
    });
}

export function setRowHeight(data, row, height) {
    data.changeData(function () {
        data.rows.setHeight(row, height);
    });
}

export function setColWidth(data, col, width) {
    data.changeData(function () {
        data.cols.setWidth(col, width);
    });
}

export function viewHeight(data) {
    const settings = data.settings;
    const view = settings.view;
    const showToolbar = settings.showToolbar;
    const readOnly = settings.readOnly;
    let height = view.height();
    if (showToolbar) height -= 82;
    if (0 == data.rpbar.show && 1 == readOnly) height += 40;
    if (1 == readOnly && height < 400) return 800;
    return height;
}

export function viewWidth(data) {
    const width = data.settings.view.width();
    const printWidth = data.printElWidth;
    return printWidth && Number(printWidth) > width ? Number(printWidth) + 120 : width;
}

export function canvasHeight(data) {
    return data.settings.canvasHeight || 600;
}

export function canvasWidth(data) {
    return data.settings.canvasWidth || 800;
}

export function freezeViewRange(data) {
    const [frozenRows, frozenCols] = data.freeze;
    return new CellRange(0, 0, frozenRows - 1, frozenCols - 1, data.freezeTotalWidth(), data.freezeTotalHeight());
}

export function viewRange(data) {
    const scroll = data.scroll;
    const rows = data.rows;
    const cols = data.cols;
    const freeze = data.freeze;
    const exceptRowSet = data.exceptRowSet;
    let startRow = scroll.ri;
    let startCol = scroll.ci;
    if (startRow <= 0) {
        const [first] = freeze;
        startRow = first;
    }
    if (startCol <= 0) {
        const [, second] = freeze;
        startCol = second;
    }
    let width = 0;
    let height = 0;
    let [endRow, endCol] = [rows.len, cols.len];
    for (let row = startRow; row < rows.len && (exceptRowSet.has(row) || (height += rows.getHeight(row), endRow = row), !(height > data.viewHeight())); row += 1);
    for (let col = startCol; col < cols.len && (endCol = col, !((width += cols.getWidth(col)) > data.viewWidth())); col += 1);
    return new CellRange(startRow, startCol, endRow, endCol, width, height);
}

export function viewPrintRange(data) {
    const scroll = data.scroll;
    const rows = data.rows;
    const cols = data.cols;
    const freeze = data.freeze;
    const exceptRowSet = data.exceptRowSet;
    let startRow = scroll.ri;
    let startCol = scroll.ci;
    if (startRow <= 0) {
        const [first] = freeze;
        startRow = first;
    }
    if (startCol <= 0) {
        const [, second] = freeze;
        startCol = second;
    }
    let width = 0;
    let height = 0;
    let [endRow, endCol] = [rows.len, cols.len];
    const printHeight = data.printElHeight || data.viewHeight();
    for (let row = startRow; row < rows.len && (exceptRowSet.has(row) || (height += rows.getHeight(row), endRow = row), !(height > printHeight)); row += 1);
    for (let col = startCol; col < cols.len && (endCol = col, !((width += cols.getWidth(col)) > data.viewWidth())); col += 1);
    return new CellRange(startRow, startCol, endRow, endCol, width, height);
}

export function eachMergesInView(data, range, callback) {
    data.merges.filterIntersects(range).forEach((item) => callback(item));
}
