// Moves the selected cells and their contained merged ranges to the destination.
import pasteRange from './paste-range.js';

export default function cutRange(sourceRange, targetRange) {
  const { clipboard, rows, merges } = this;
  pasteRange.call(this, sourceRange, targetRange, 'all');
  rows.deleteCells(sourceRange, 'all');
  merges.deleteWithin(sourceRange);
  merges.move(sourceRange, targetRange.sri - sourceRange.sri, targetRange.sci - sourceRange.sci);
  clipboard.clear();
}
