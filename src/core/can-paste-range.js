// Checks whether a paste or autofill footprint reaches any merged range.
import { translate } from './i18n.js';

export default function canPasteRange(sourceRange, targetRange, notify = () => {}) {
  const range = targetRange.clone();
  const [sourceRowCount, sourceColCount] = sourceRange.size();
  const [targetRowCount, targetColCount] = targetRange.size();
  if (sourceRowCount > targetRowCount) range.eri = targetRange.sri + sourceRowCount - 1;
  if (sourceColCount > targetColCount) range.eci = targetRange.sci + sourceColCount - 1;
  if (!this.merges.intersects(range)) return true;
  notify(translate('error.pasteForMergedCell'));
  return false;
}
