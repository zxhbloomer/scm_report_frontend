// Resolves a viewport Y coordinate to a visible row and its top edge.
export default function hitRow(y, lineHeight) {
  const { rows, exceptRowSet } = this;
  let height = rows.height;
  if (this.freezeTotalHeight() + rows.height < y) height -= lineHeight;
  let top = height;
  let rowHeight = rows.height;
  let row = 0;
  for (; row < rows.len && !(top > y); row += 1) {
    if (!exceptRowSet.has(row)) {
      rowHeight = rows.getHeight(row);
      top += rowHeight;
    }
  }
  top -= rowHeight;
  return top <= 0 ? { ri: -1, top: 0, height: rowHeight } : { ri: row - 1, top, height: rowHeight };
}
