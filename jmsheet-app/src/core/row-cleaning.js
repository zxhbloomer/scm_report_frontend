import isPlainObject from './is-plain-object.js';

// SCM fork: only trailing clean rows are removed; a later retained row resets candidates.
export default function cleanRows(rows, remove = true) {
  if (isPlainObject(rows) === false) return rows;

  let firstCandidate = -1;
  let candidates = [];
  const keep = (index) => {
    if (firstCandidate === -1) firstCandidate = index;
    candidates.push(index);
  };

  for (const [index, row] of Object.entries(rows)) {
    if (index === 'len') continue;
    const cells = row == null ? undefined : row.cells;
    if (!cells) {
      keep(index);
      continue;
    }
    const values = Object.values(cells);
    if (!values.length) {
      keep(index);
      continue;
    }

    let retained = false;
    for (const cell of values) {
      if (cell?.text != null) {
        const text = cell.text;
        const style = cell.style;
        let blankRetained = true;
        if (typeof text === 'string' && text.trim() === '') {
          blankRetained = !!(
            cell.fixedTail || cell.fixedHead || cell.dynamicMerge || cell.loopBlock ||
            cell.zonedEdition || cell.hidden || cell.display || cell.completeBlankRow ||
            cell.filterNegative === true || cell.filterEmptyValue === true ||
            cell.noCalculate === true || cell.linkIds || cell.completeBlankStatus ||
            cell.customTableTitleSorts || cell.decimalPlaces || cell.aggregate || cell.textOrders
          );
          if (style != null && Array.isArray(this.styles) && this.styles[style]) {
            const styleKeys = Object.keys(this.styles[style]);
            blankRetained = !!styleKeys.length && (styleKeys.length !== 1 || this.styles[style].format == null);
          }
        }
        if (blankRetained) {
          retained = true;
          break;
        }
      }
      if (cell?.style != null) {
        const styleIndex = cell.style;
        if (!this.styles[styleIndex] || Object.keys(this.styles[styleIndex]).length !== 1 || this.styles[styleIndex].format == null) {
          retained = true;
          break;
        }
      }
      retained = false;
    }
    if (retained) {
      firstCandidate = -1;
      candidates = [];
    } else {
      keep(index);
    }
  }

  if (remove === true) {
    if (firstCandidate !== -1) for (const index of candidates) delete rows[index];
    return rows;
  }
  return firstCandidate !== -1;
}
