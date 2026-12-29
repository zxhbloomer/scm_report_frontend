// Native row/column insertion and removal commands; callers provide the data proxy.
export function insert(data, type) {
    const count = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
    data.changeData(function() {
        const range = data.selector.range;
        const row = range.sri;
        const col = range.sci;
        const rows = data.rows;
        const merges = data.merges;
        const cols = data.cols;
        let shiftIndex = row;
        if (type === "row") {
            rows.insert(row, count);
        } else if (type === "column") {
            rows.insertColumn(col, count);
            shiftIndex = col;
            cols.len += 1;
        }
        merges.shift(type, shiftIndex, count, function(ri, ci, rowDelta, colDelta) {
            const cell = rows.getCell(ri, ci);
            cell.merge[0] += rowDelta;
            cell.merge[1] += colDelta;
        });
    });
}

export function deleteSelection(data, type) {
    data.changeData(function() {
        const rows = data.rows;
        const merges = data.merges;
        const selector = data.selector;
        const cols = data.cols;
        const firstRange = selector.range;
        const range = selector.range;
        const sri = range.sri;
        const sci = range.sci;
        const eri = range.eri;
        const eci = range.eci;
        const sizes = selector.range.size();
        const [rowCount, colCount] = sizes;
        let shiftIndex = sri;
        let shiftCount = rowCount;
        if (type === "row") {
            rows.delete(sri, eri, data);
            data.deleteEvent(type, sri, eri);
        } else if (type === "column") {
            rows.deleteColumn(sci, eci, data);
            shiftIndex = firstRange.sci;
            shiftCount = colCount;
            cols.len -= 1;
            data.deleteEvent(type, sci, eci);
        }
        merges.shift(type, shiftIndex, -shiftCount, function(ri, ci, rowDelta, colDelta) {
            const cell = rows.getCell(ri, ci);
            cell.merge[0] += rowDelta;
            cell.merge[1] += colDelta;
            if (cell.merge[0] === 0 && cell.merge[1] === 0) {
                delete cell.merge;
            }
        });
    });
}
