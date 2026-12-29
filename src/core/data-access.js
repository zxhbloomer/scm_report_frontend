import { merge } from "./helper.js";

export function getCell(data, row, col) {
    return data.rows.getCell(row, col);
}

export function getCellOrMergeCell(data, row, col) {
    if (data.merges.isMerged(row, col) == 1) {
        const merge = data.merges.getFirstIncludes(row, col);
        if (merge) {
            return data.rows.getCell(merge.sri, merge.sci);
        }
    }
    return data.rows.getCell(row, col);
}

export function setCustomCell(data, row, col, cell) {
    data.rows.setCell(row, col, cell);
}

export function getCellTextOrDefault(data, row, col) {
    const cell = data.getCell(row, col);
    if (cell && cell.text) {
        if (cell.funcname) {
            return "";
        }
        return cell.text;
    }
    return "";
}

export function getCellStyle(data, row, col) {
    const cell = data.getCell(row, col);
    if (cell && cell.style !== undefined) {
        return data.styles[cell.style];
    }
    return null;
}

export function getCellStyleOrDefault(data, row, col) {
    const styles = data.styles;
    const cell = data.rows.getCell(row, col);
    const style = cell && cell.style !== undefined ? styles[cell.style] : {};
    return merge(data.defaultStyle(), style);
}

export function getLinkCellColor(data, cell) {
    const styles = data.styles;
    const style = cell && cell.style !== undefined ? styles[cell.style] : {};
    if (style.color) {
        return style.color;
    }
    return "blue";
}

export function getSelectedCellStyle(data) {
    const selector = data.selector;
    const { ri, ci } = selector;
    return data.getCellStyleOrDefault(ri, ci);
}

export function getSelectedCell(data) {
    const selector = data.selector;
    const { ri, ci } = selector;
    let row = ri;
    if (data.unsortedRowMap.has(ri)) {
        row = data.unsortedRowMap.get(ri);
    }
    return data.rows.getCell(row, ci);
}

export function isSignleSelected(data) {
    const range = data.selector.range;
    const { sri, sci, eri, eci } = range;
    const cell = data.getCell(sri, sci);
    if (cell && cell.merge) {
        const [rowSpan, colSpan] = cell.merge;
        if (sri + rowSpan === eri && sci + colSpan === eci) {
            return true;
        }
    }
    return !data.selector.multiple();
}

export function isMergeCellAddRightBorder(data, row, col, rightBorder) {
    const cell = data.getCell(row, col);
    if (cell && cell.merge) {
        const [rowSpan, colSpan] = cell.merge;
        rowSpan;
        if (col + colSpan === rightBorder) {
            return true;
        }
    }
    return false;
}
