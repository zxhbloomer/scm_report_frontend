import { equals } from "./helper.js";

// Be 的度量、遍历与样式索引；以数据对象为显式参数，不改变其宿主绑定。
export function freezeTotalWidth(data) {
    return data.cols.sumWidth(0, data.freeze[1]);
}

export function freezeTotalHeight(data) {
    return data.rows.sumHeight(0, data.freeze[0]);
}

export function getMaxCellIndex(cells) {
    const maxima = [];
    for (const row in cells) {
        const rowCells = cells[row].cells;
        if (rowCells) {
            const indexes = [];
            for (const col in rowCells) {
                indexes.push(Number(col));
                const merge = rowCells[col].merge;
                if (merge) {
                    indexes.push(merge[1] - 1);
                }
            }
            maxima.push(Math.max(...indexes));
        }
    }
    return Math.max(...maxima);
}

export function exceptRowTotalHeight(data, start, end) {
    const exceptRowSet = data.exceptRowSet;
    const rows = data.rows;
    let total = 0;
    Array.from(exceptRowSet).forEach(function(row) {
        if (row < start || row > end) {
            total += rows.getHeight(row);
        }
    });
    return total;
}

export function getEndRowIndex(data, offset, viewportHeight) {
    const rows = data.rows;
    const exceptRowSet = data.exceptRowSet;
    let rowspan = 0;
    let row = parseInt(offset) - 1;
    for (let sum = 0; sum < viewportHeight;) {
        row += 1;
        if (!exceptRowSet.has(row)) {
            sum += rows.getHeight(row);
        }
        rowspan += 1;
    }
    return { eri: row, rowspan };
}

export function getEndColIndex(data, offset, viewportWidth) {
    const cols = data.cols;
    const exceptRowSet = data.exceptRowSet;
    let colspan = 0;
    let col = parseInt(offset) - 1;
    for (let sum = 0; sum < viewportWidth;) {
        col += 1;
        if (!exceptRowSet.has(col)) {
            sum += cols.getWidth(col);
        }
        colspan += 1;
    }
    return { eci: col, colspan };
}

export function rowEach(data, start, end, callback) {
    let y = 0;
    const rows = data.rows;
    const exceptRowSet = data.exceptRowSet;
    let skipped = 0;
    const snapshot = Array.from(exceptRowSet);
    for (let index = 0; index < snapshot.length; index += 1) {
        if (snapshot[index] < start) {
            skipped += 1;
        }
    }
    for (let row = start + skipped; row <= end + skipped; row += 1) {
        if (exceptRowSet.has(row)) {
            skipped += 1;
        } else {
            const height = rows.getHeight(row);
            callback(row, y, height);
            y += height;
        }
    }
}

export function colEach(data, start, end, callback) {
    let x = 0;
    const cols = data.cols;
    for (let col = start; col <= end; col += 1) {
        const width = cols.getWidth(col);
        callback(col, x, width);
        x += width;
    }
}

export function defaultStyle(data) {
    return data.settings.style;
}

export function addStyle(data, style) {
    for (let index = 0; index < data.styles.length; index += 1) {
        const item = data.styles[index];
        if (equals(item, style)) {
            return index;
        }
    }
    data.styles.push(style);
    return data.styles.length - 1;
}
