import { createElement as h } from './element.js';
import { translate } from '../core/i18n.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Modal from './modal.js';
import FormInput from './form-input.js';
import FormField from './form-field.js';
import FormSelect from './form-select.js';
import { Button } from './sort_filter.js';

export default class ValidationCriteriaDialog extends Modal {
  constructor() {
    const mf = new FormField(
      new FormSelect('cell', ['cell'], '100%', (value) => translate(`dataValidation.modeType.${value}`)),
      { required: true },
      `${translate('dataValidation.range')}:`,
      100,
    );
    const rf = new FormField(
      new FormInput('120px', 'E3 or E3:F12'),
      { required: true, pattern: /^([A-Z]{1,2}[1-9]\d*)(:[A-Z]{1,2}[1-9]\d*)?$/ },
    );
    const cf = new FormField(
      new FormSelect(
        'list',
        ['list', 'number', 'date', 'phone', 'email'],
        '100%',
        (value) => translate(`dataValidation.type.${value}`),
        (value) => this.criteriaSelected(value),
      ),
      { required: true },
      `${translate('dataValidation.criteria')}:`,
      100,
    );
    const of = new FormField(
      new FormSelect(
        'be',
        ['be', 'nbe', 'eq', 'neq', 'lt', 'lte', 'gt', 'gte'],
        '160px',
        (value) => translate(`dataValidation.operator.${value}`),
        (value) => this.criteriaOperatorSelected(value),
      ),
      { required: true },
    ).hide();
    const minvf = new FormField(new FormInput('70px', '10'), { required: true }).hide();
    const maxvf = new FormField(new FormInput('70px', '100'), { required: true, type: 'number' }).hide();
    const svf = new FormField(new FormInput('120px', 'a,b,c'), { required: true });
    const vf = new FormField(new FormInput('70px', '10'), { required: true, type: 'number' }).hide();
    super(translate('contextmenu.validation'), [
      h('div', `${cssPrefix}-form-fields`).children(mf.el, rf.el),
      h('div', `${cssPrefix}-form-fields`).children(cf.el, of.el, minvf.el, maxvf.el, vf.el, svf.el),
      h('div', `${cssPrefix}-buttons`).children(
        new Button('cancel').on('click', () => this.btnClick('cancel')),
        new Button('remove').on('click', () => this.btnClick('remove')),
        new Button('save', 'primary').on('click', () => this.btnClick('save')),
      ),
    ]);
    this.mf = mf;
    this.rf = rf;
    this.cf = cf;
    this.of = of;
    this.minvf = minvf;
    this.maxvf = maxvf;
    this.vf = vf;
    this.svf = svf;
    this.change = () => {};
  }

  showVf(type) {
    const hint = type === 'date' ? '2018-11-12' : '10';
    this.vf.input.hint(hint);
    this.vf.show();
  }

  criteriaSelected(type) {
    const { of, minvf, maxvf, vf, svf } = this;
    if (type === 'date' || type === 'number') {
      of.show();
      minvf.rule.type = type;
      maxvf.rule.type = type;
      if (type === 'date') {
        minvf.hint('2018-11-12');
        maxvf.hint('2019-11-12');
      } else {
        minvf.hint('10');
        maxvf.hint('100');
      }
      minvf.show();
      maxvf.show();
      vf.hide();
      svf.hide();
    } else {
      if (type === 'list') svf.show();
      else svf.hide();
      vf.hide();
      of.hide();
      minvf.hide();
      maxvf.hide();
    }
  }

  criteriaOperatorSelected(operator) {
    if (operator) {
      if (operator === 'be' || operator === 'nbe') {
        this.minvf.show();
        this.maxvf.show();
        this.vf.hide();
      } else {
        const type = this.cf.val();
        this.vf.rule.type = type;
        this.vf.hint(type === 'date' ? '2018-11-12' : '10');
        this.vf.show();
        this.minvf.hide();
        this.maxvf.hide();
      }
    }
  }

  btnClick(button) {
    if (button === 'cancel') this.hide();
    else if (button === 'remove') {
      this.change('remove');
      this.hide();
    } else if (button === 'save') {
      const names = ['mf', 'rf', 'cf', 'of', 'svf', 'vf', 'minvf', 'maxvf'];
      for (const name of names) {
        if (this[name].isShow() && !this[name].validate()) return;
      }
      const mode = this.mf.val();
      const ref = this.rf.val();
      const type = this.cf.val();
      const operator = this.of.val();
      let value = this.svf.val();
      if (type === 'number' || type === 'date') {
        value = operator === 'be' || operator === 'nbe'
          ? [this.minvf.val(), this.maxvf.val()]
          : this.vf.val();
      }
      this.change('save', mode, ref, { type, operator, required: false, value });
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
