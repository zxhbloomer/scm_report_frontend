import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export default class FormInput {
  constructor(width, placeholder) {
    this.vchange = () => {};
    this.el = h('div', `${cssPrefix}-form-input`);
    this.input = h('input', '')
      .css('width', width)
      .on('input', (event) => this.vchange(event))
      .attr('placeholder', placeholder);
    this.el.child(this.input);
  }

  hint(text) {
    this.input.attr('placeholder', text);
  }

  val(value) {
    return this.input.val(value);
  }

  setNumberInput() {
    this.input.attr('type', 'number');
    this.input.css('padding-right', 0);
  }
}
