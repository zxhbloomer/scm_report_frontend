// 与参考实现及反编译原件一致的剪贴板范围状态。
export class Clipboard {
  constructor() { this.range = null; this.state = 'clear'; }
  copy(range) { this.range = range; this.state = 'copy'; return this; }
  cut(range) { this.range = range; this.state = 'cut'; return this; }
  isCopy() { return this.state === 'copy'; }
  isCut() { return this.state === 'cut'; }
  isClear() { return this.state === 'clear'; }
  clear() { this.range = null; this.state = 'clear'; }
}
export default Clipboard;
