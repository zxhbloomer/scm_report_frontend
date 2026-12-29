import getTrim from "../jmsheet/module-33.js";
import getIndexOf from "../jmsheet/module-22.js";
import objectKeys from "../jmsheet/module-11.js";

export function handleCompleteBlankRowList(data, rowsSource) {
    const rowStore = rowsSource.rows;
    const results = [];
    for (const rowKey of objectKeys(rowStore)) {
        if ("len" == rowKey || rowKey < 0) {
            continue;
        }
        const row = rowStore[rowKey];
        if (row && row.cells) {
            const cells = row.cells;
            for (const colKey of objectKeys(cells)) {
                const cell = cells[colKey];
                if (cell) {
                    const status = cell.completeBlankStatus;
                    const text = cell.text;
                    if (1 == status && text && getIndexOf(text).call(text, "#{") >= 0) {
                        const completeRows = cell.completeBlankRow;
                        const code = data.getDbCodeByText(text);
                        if (code && 2 == code.length) {
                            results.push({ db: code[0], field: code[1], rows: completeRows });
                        }
                    }
                }
            }
        }
    }
    if (results.length > 0) {
        data.completeBlankRowList = results;
    }
}

export function clearVirtualCellByIndex(data, marker, row, col) {
    const cell = data.rows.getCell(row, col);
    data.clearVirtualCell(marker, row, col, cell);
}

export function clearVirtualCell(data, marker, row, col, cell) {
    if (cell && cell.virtual && cell.virtual == marker) {
        const text = cell.text;
        if (text) {
            const coerced = text + "";
            if (0 == getTrim(coerced).call(coerced).length) {
                data.rows.deleteCell(row, col);
            } else {
                delete cell.virtual;
            }
        } else {
            delete cell.virtual;
        }
    }
}

export function clearRowVirtualCell(data, marker, row) {
    const record = data.rows.get(row);
    if (record && record.cells) {
        data.rows.eachCells(row, function(col, cell) {
            data.clearVirtualCell(marker, row, col, cell);
        });
    }
}
