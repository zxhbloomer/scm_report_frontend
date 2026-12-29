import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Modal from './modal.js';
import FormInput from './form-input.js';
import FormField from './form-field.js';
import { Button } from './sort_filter.js';

export default class RepeatCountDialog extends Modal {
  constructor() {
    const inputEle = new FormField(
      new FormInput('120px', ''),
      { required: true, type: 'number' },
      '请输入次数:',
    );
    super('', [
      h('div', `${cssPrefix}-form-fields`).children(inputEle.el),
      h('div', `${cssPrefix}-buttons`).children(
        new Button('cancel').on('click', () => this.btnClick('cancel')),
        new Button('save', 'primary').on('click', () => this.btnClick('save')),
      ),
    ]);
    this.inputEle = inputEle;
    this.change = () => {};
    this.key = '';
  }

  open(options) {
    this.setTitleText(options.title);
    this.setModalWidth(`${options.width}px`);
    this.inputEle.input.setNumberInput();
    this.key = options.key;
    this.show();
  }

  btnClick(button) {
    if (button === 'cancel') this.hide();
    else if (button === 'remove') {
      this.change('remove');
      this.hide();
    } else if (button === 'save') {
      const value = this.inputEle.val();
      this.change(this.key, 'save', value);
      this.hide();
    }
  }

  setValue(value) {
    if (value) {
      const { mf, rf, cf, of, svf, vf, minvf, maxvf } = this;
      const mode = value.mode;
      const ref = value.ref;
      const validator = value.validator || { type: 'list' };
      const type = validator.type;
      const operator = validator.operator;
      const fieldValue = validator.value;
      mf.val(mode || 'cell');
      rf.val(ref);
      cf.val(type);
      of.val(operator);
      if (Array.isArray(fieldValue)) {
        minvf.val(fieldValue[0]);
        maxvf.val(fieldValue[1]);
      } else {
        svf.val(fieldValue || '');
        vf.val(fieldValue || '');
      }
      this.criteriaSelected(type);
      this.criteriaOperatorSelected(operator);
    }
    this.show();
  }
}
