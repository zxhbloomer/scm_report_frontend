// Resolves a viewport X coordinate to a visible column and its left edge.
import helper from './helper.js';

export default function hitColumn(x, indexWidth) {
  const cols = this.cols;
  let start = cols.indexWidth;
  if (this.freezeTotalWidth() + cols.indexWidth < x) start -= indexWidth;
  const [index, left, width] = helper.rangeReduceIf(0, cols.len, start, cols.indexWidth, x, (ci) => cols.getWidth(ci));
  if (left < 0) return { ci: -1, left: 0, width: cols.indexWidth };
  return { ci: index - 1, left, width };
}
