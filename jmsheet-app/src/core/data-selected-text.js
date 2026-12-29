import getFindIndexMethod from "../jmsheet/module-46.js";
import getSpliceMethod from "../jmsheet/module-36.js";

export function setSelectedCellText(data, text) {
    const type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "input";
    const autoFilter = data.autoFilter;
    const selector = data.selector;
    const rows = data.rows;
    const ri = selector.ri;
    const ci = selector.ci;
    let unsortedRow = ri;
    if (data.unsortedRowMap.has(ri)) {
        unsortedRow = data.unsortedRowMap.get(ri);
    }
    const originalCell = rows.getCell(unsortedRow, ci);
    const originalText = originalCell ? originalCell.text : "";
    data.setCellText(unsortedRow, ci, text, type);
    if (autoFilter.active()) {
        const filter = autoFilter.getFilter(ci);
        if (filter) {
            const searchedValue = filter.value;
            const findIndex = getFindIndexMethod(searchedValue);
            const index = findIndex.call(searchedValue, function(value) {
                return value === originalText;
            });
            if (index >= 0) {
                const splicedValue = filter.value;
                const splice = getSpliceMethod(splicedValue);
                splice.call(splicedValue, index, 1, text);
            }
        }
    }
}
