let originalText = null;
let hasOriginalText = null;

export function setCellText(data, row, col, text, type) {
  const rows = data.rows;
  const history = data.history;
  const validations = data.validations;
  if (type === "finished") {
    rows.setCellText(row, col, originalText || "");
    history.add(data.getData());
    rows.setCellText(row, col, text);
    originalText = null;
    hasOriginalText = null;
  } else {
    const cell = data.getCell(row, col);
    hasOriginalText = hasOriginalText === null && cell != null && cell.text != null;
    if (hasOriginalText && originalText == null) {
      originalText = cell.text;
    }
    rows.setCellText(row, col, text);
    data.change(data.getData());
  }
  validations.validate(row, col, text);
}
