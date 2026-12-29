// 自动筛选条件；operator 的 all/in 快捷判断与原版参考一致。
export class Filter {
  constructor(ci, operator, value) {
    this.ci = ci;
    this.operator = operator;
    this.value = value;
  }
  set(operator, value) {
    this.operator = operator;
    this.value = value;
  }
  includes(value) {
    const { operator, value: accepted } = this;
    if (operator === 'all') return true;
    if (operator === 'in') return accepted.includes(value);
    return false;
  }
  vlength() { return this.operator === 'in' ? this.value.length : 0; }
  getData() { return { ci: this.ci, operator: this.operator, value: this.value }; }
}
export default Filter;
