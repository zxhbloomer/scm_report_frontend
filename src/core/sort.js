// 自动筛选的列排序方向。
export class Sort {
  constructor(ci, order) { this.ci = ci; this.order = order; }
  asc() { return this.order === 'asc'; }
  desc() { return this.order === 'desc'; }
}
export default Sort;
