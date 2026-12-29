// 撤销栈仅保存 JSON 快照；事件通知保持原行为，宿主实例沿用运行时全局 xs。
export function notifyHistoryChange(type, action) {
  const spreadsheet = globalThis.xs;
  const { sheet, data } = spreadsheet;
  const { ri, ci } = sheet.clickCell;
  const before = data.getCell(ri, ci);
  action();
  const after = data.getCell(ri, ci);
  sheet.onSettingEvent('history', { type, before, after, ri, ci });
}

export class History {
  constructor() {
    this.undoItems = [];
    this.redoItems = [];
  }

  add(data) {
    this.undoItems.push(JSON.stringify(data));
    this.redoItems = [];
  }
  canUndo() { return this.undoItems.length > 0; }
  canRedo() { return this.redoItems.length > 0; }

  undo(data, callback) {
    if (!this.canUndo()) return;
    this.redoItems.push(JSON.stringify(data));
    notifyHistoryChange('undo', () => callback(JSON.parse(this.undoItems.pop())));
  }
  redo(data, callback) {
    if (!this.canRedo()) return;
    this.undoItems.push(JSON.stringify(data));
    notifyHistoryChange('redo', () => callback(JSON.parse(this.redoItems.pop())));
  }
}

export default History;
