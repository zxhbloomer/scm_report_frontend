// SCM fork: blank-only columns are optional on submission. Numeric indices are inferred from cells.
export default function cleanCols(rows, remove = true) {
  let indexes = new Set();
  for (const rowKey in rows) {
    const cells = rows[rowKey].cells || {};
    for (const cellKey of Object.keys(cells)) indexes.add(+cellKey);
  }
  if (indexes.size) {
    // Preserve the original Reflect.construct(Array, values) call shape,
    // including its sparse-array behavior when the Set has one element.
    indexes = Reflect.construct(Array, Array.from(indexes));
    indexes.sort((a, b) => b - a);
    console.log(indexes);
  }

  const emptyColumns = new Set();
  columns: for (let index = 0; index < indexes.length; index += 1) {
    const column = indexes[index];
    let empty = true;
    for (const rowKey in rows) {
      const cell = rows[rowKey].cells?.[column];
      if (cell?.text != null) {
        const text = cell.text;
        const style = cell.style;
        if (typeof text !== 'string' || text.trim() !== '') {
          empty = false;
          break columns;
        }
        if (
          cell.fixedTail || cell.fixedHead || cell.dynamicMerge || cell.loopBlock ||
          cell.zonedEdition || cell.hidden || cell.display || cell.completeBlankRow ||
          cell.filterNegative === true || cell.filterEmptyValue === true ||
          cell.noCalculate === true || cell.linkIds || cell.completeBlankStatus ||
          cell.customTableTitleSorts || cell.decimalPlaces || cell.aggregate || cell.textOrders
        ) {
          empty = false;
          break columns;
        }
        empty = true;
        if (style != null && Array.isArray(this.styles) && this.styles[style]) {
          const styleKeys = Object.keys(this.styles[style]);
          if (styleKeys.length) {
            if (styleKeys.length !== 1 || this.styles[style].format == null) {
              empty = false;
              break columns;
            }
            empty = true;
          } else empty = true;
        }
      }
      if (cell?.style != null) {
        const styleIndex = cell.style;
        if (!this.styles[styleIndex] || Object.keys(this.styles[styleIndex]).length !== 1 || this.styles[styleIndex].format == null) {
          empty = false;
          break columns;
        }
      }
    }
    if (empty) {
      if (!remove) return true;
      emptyColumns.add(column);
    }
  }

  if (remove) {
    for (const rowKey in rows) {
      const cells = rows[rowKey]?.cells ?? {};
      for (const column of emptyColumns) delete cells[column];
    }
    return rows;
  }
  return false;
}
