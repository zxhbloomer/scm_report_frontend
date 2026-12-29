import { createElement as h } from './element.js';

export default class PaginationInput {
  constructor(page = '1', total = '1') {
    this.page = page;
    this.total = total;
    this.tag = 'input';
    const input = h('input').attr('type', 'text').val(page);
    const countSpan = h('span');
    const totalRecordSpan = h('span');
    const wrapper = h('div', 'ty-bar-input').children(
      h('div', 'btn-input').child(input),
      h('div', 'btn-text').children(
        h('span').css('margin-left', '8px').css('display', 'inline-block').css('line-height', '17px').html('/'),
        countSpan.html(total),
        totalRecordSpan,
      ),
    );
    this.el = wrapper;
    this.input = input;
    this.countSpan = countSpan;
    this.totalRecordSpan = totalRecordSpan;
    this.totalCount = 0;
    this.change = () => {};
  }

  initPage(page) {
    this.page = page;
  }

  change(page) {
    console.log(page);
  }

  updateTotalRecord(total) {
    this.totalCount = total;
    if (total > 0) this.totalRecordSpan.html(` &nbsp;&nbsp;(共${this.totalCount}条)`);
    else this.totalRecordSpan.html('');
  }

  setState(state) {
    this.el.disabled(state);
  }

  getPageNo() {
    return this.input.val();
  }
}
