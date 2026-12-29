import { createElement as h } from './element.js';
import { translate } from '../core/i18n.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export const validators = {
  number: /(^\d+$)|(^\d+(\.\d{0,4})?$)/,
  date: /^\d{4}-\d{1,2}-\d{1,2}$/,
};

export default class FormField {
  constructor(input, rule, labelText, labelWidth) {
    this.label = '';
    this.rule = rule;
    if (labelText) {
      this.label = h('label', 'label').css('width', `${labelWidth}px`).html(labelText);
    }
    this.tip = h('div', 'tip').child('tip').hide();
    this.input = input;
    this.input.vchange = () => this.validate();
    this.el = h('div', `${cssPrefix}-form-field`).children(this.label, input.el, this.tip);
  }

  isShow() {
    return this.el.css('display') !== 'none';
  }

  show() {
    this.el.show();
  }

  hide() {
    this.el.hide();
    return this;
  }

  val(value) {
    return this.input.val(value);
  }

  hint(text) {
    this.input.hint(text);
  }

  validate() {
    const { input, rule, tip, el } = this;
    const value = input.val();
    if (rule.required && /^\s*$/.test(value)) {
      tip.html(translate('validation.required'));
      el.addClass('error');
      return false;
    }
    if ((rule.type || rule.pattern) && !(rule.pattern || validators[rule.type]).test(value)) {
      tip.html(translate('validation.notMatch'));
      el.addClass('error');
      return false;
    }
    el.removeClass('error');
    return true;
  }
}
