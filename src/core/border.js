import helper from './helper.js';

export function applyCellBorder(row, col, border) {
  const styles = this.styles;
  const cell = this.rows.getCellOrNew(row, col);
  let style = {};
  if (cell.style !== undefined) style = helper.cloneDeep(styles[cell.style]);
  if (style.border) Object.assign(style.border, Object.assign({}, border));
  else Object.assign(style, { border });
  cell.style = this.addStyle(style);
}

export function applyBorders(options) {
  const mode = options.mode;
  const style = options.style;
  const color = options.color;
  const styles = this.styles;
  const selector = this.selector;
  const rows = this.rows;
  const range = selector.range;
  const sri = range.sri;
  const sci = range.sci;
  const eri = range.eri;
  const eci = range.eci;
  const multiple = !this.isSignleSelected();

  if (!multiple && (mode === 'inside' || mode === 'horizontal' || mode === 'vertical')) return;
  if (mode === 'outside' && !multiple) {
    applyCellBorder.call(this, sri, sci, {
      top: [style, color],
      bottom: [style, color],
      left: [style, color],
      right: [style, color],
    });
    return;
  }

  if (mode === 'none') {
    const context = this;
    range.each((row, col) => {
      const cell = rows.getCell(row, col);
      if (cell && cell.style !== undefined) {
        const nextStyle = helper.cloneDeep(styles[cell.style]);
        delete nextStyle.border;
        cell.style = context.addStyle(nextStyle);
      }
    });
    return;
  }

  if (mode === 'all' || mode === 'inside' || mode === 'outside' || mode === 'horizontal' || mode === 'vertical') {
    // Preserve the fork's merge skipping and its per-side boundary rules.
    const activeMerges = [];
    for (let row = sri; row <= eri; row += 1) {
      for (let col = sci; col <= eci; col += 1) {
        const expired = [];
        for (let index = 0; index < activeMerges.length; index += 1) {
          const [startRow, startCol, rowSpan, colSpan] = activeMerges[index];
          if (row === startRow + rowSpan + 1) expired.push(index);
          if (startRow <= row && row <= startRow + rowSpan && col === startCol) {
            col += colSpan + 1;
            break;
          }
        }
        for (const index of expired.reverse()) activeMerges.splice(index, 1);
        if (col > eci) break;

        const cell = rows.getCell(row, col);
        let rowSpanOffset = 0;
        let colSpanOffset = 0;
        if (cell && cell.merge) {
          [rowSpanOffset, colSpanOffset] = cell.merge;
          activeMerges.push([row, col, rowSpanOffset, colSpanOffset]);
        }
        const reachesBottom = rowSpanOffset > 0 && row + rowSpanOffset === eri;
        const reachesRight = colSpanOffset > 0 && col + colSpanOffset === eci;
        let edges = {};
        if (mode === 'all') {
          edges = { bottom: [style, color], top: [style, color], left: [style, color], right: [style, color] };
        } else if (mode === 'inside') {
          if (!reachesRight && col < eci) edges.right = [style, color];
          if (!reachesBottom && row < eri) edges.bottom = [style, color];
        } else if (mode === 'horizontal') {
          if (!reachesBottom && row < eri) edges.bottom = [style, color];
        } else if (mode === 'vertical') {
          if (!reachesRight && col < eci) edges.right = [style, color];
        } else if (mode === 'outside' && multiple) {
          if (sri === row) edges.top = [style, color];
          if (reachesBottom || eri === row) edges.bottom = [style, color];
          if (sci === col) edges.left = [style, color];
          if (reachesRight || eci === col) edges.right = [style, color];
        }
        if (Object.keys(edges).length > 0) applyCellBorder.call(this, row, col, edges);
        col += colSpanOffset;
      }
    }
    return;
  }

  if (mode === 'top' || mode === 'bottom') {
    for (let col = sci; col <= eci; col += 1) {
      if (mode === 'top') {
        applyCellBorder.call(this, sri, col, { top: [style, color] });
        col += rows.getCellMerge(sri, col)[1];
      }
      if (mode === 'bottom') {
        applyCellBorder.call(this, eri, col, { bottom: [style, color] });
        col += rows.getCellMerge(eri, col)[1];
      }
    }
    return;
  }

  if (mode === 'left' || mode === 'right') {
    for (let row = sri; row <= eri; row += 1) {
      if (mode === 'left') {
        applyCellBorder.call(this, row, sci, { left: [style, color] });
        row += rows.getCellMerge(row, sci)[0];
      }
      if (mode === 'right') {
        if (this.isMergeCellAddRightBorder(row, sci, eci)) {
          applyCellBorder.call(this, row, sci, { right: [style, color] });
          row += rows.getCellMerge(row, sci)[0];
        } else {
          applyCellBorder.call(this, row, eci, { right: [style, color] });
          row += rows.getCellMerge(row, eci)[0];
        }
      }
    }
  }
}

export default applyBorders;
