import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Suggest from './suggest.js';
import DatePicker from './date-picker.js';
import {
  normalFormulas,
  databaseFormulas,
  dateFormulas,
  mathFormulas,
  stringFormulas,
  colorFormulas,
  conditionalFormulas,
  typeCheckFormulas,
} from '../core/formula-groups.js';

const NORMAL = 'normal';
const EXP_VALUE = 'exp-value';
const EXP_DB = 'exp-db';
let initialInput = null;

function expressionType(value) {
  if (!value) return NORMAL;
  if (value.indexOf('=DB') >= 0) return EXP_DB;
  if (value.indexOf('#') >= 0 || value.indexOf('$') >= 0) return EXP_VALUE;
  return NORMAL;
}

function adjustTextArea() {
  if (!/^\s*$/.test(this.inputText)) {
    const line = this.textlineEl;
    const input = this.textEl;
    const area = this.areaOffset;
    const width = line.offset().width + 9;
    const right = this.viewFn().width - area.left - 9 - 228 - 248;
    if (width > area.width) {
      let target = width;
      if (width > right) {
        target = right;
        let lines = parseInt(width / right, 10);
        lines += width % right > 0 ? 1 : 0;
        lines *= this.rowHeight;
        if (lines > area.height) input.css('height', `${lines}px`);
      }
      input.css('width', `${target}px`);
    }
  }
}

function applyNormalInput(value) {
  const suggest = this.suggest;
  const textline = this.textlineEl;
  const validator = this.validator;
  this.inputText = value;
  if (validator) {
    if (validator.type === 'list') suggest.search(value);
    else suggest.hide();
  } else {
    const index = value.lastIndexOf('=');
    if (index !== -1) suggest.search(value.substring(index + 1));
    else suggest.hide();
  }
  textline.html(value);
  adjustTextArea.call(this);
  this.change('input', value);
}

function onInput(event) {
  const value = event.target.value;
  if (this.cell !== null) {
    if (('editable' in this.cell && this.cell.editable == 1) || this.cell.editable === undefined) {
      applyNormalInput.call(this, value);
    } else {
      event.target.value = '';
    }
  } else {
    applyNormalInput.call(this, value);
  }
}

function focusAt(position) {
  const input = this.textEl.el;
  setTimeout(() => {
    input.focus();
    input.setSelectionRange(position, position);
  }, 0);
}

function setValueAndFocus(value, position) {
  const input = this.textEl;
  const line = this.textlineEl;
  input.el.blur();
  input.val(value);
  line.html(value);
  focusAt.call(this, position);
}

function onKeyDown(event) {
  switch (event.keyCode || event.which) {
    case 27:
      if (initialInput != null) {
        this.inputText = initialInput;
        if (initialInput === '') this.change('finished', ' ');
      }
      this.clear();
      break;
    case 37:
    case 39:
    case 8:
      setTimeout(() => updateExpressionCellInfo.call(this, event), 50);
  }
}

function onBlur() {
  const design = xs.sheet.fillFormDesign;
  if (design != null) design.setPageJson(xs.data.rows.getData());
}

function onFocus(event) {
  console.log('focus', event);
  setTimeout(() => {
    if (initialInput == null) initialInput = event.target.value;
    updateExpressionCellInfo.call(this, event);
  }, 50);
}

function onClick(event) {
  console.log('click', event);
  updateExpressionCellInfo.call(this, event);
}

function matchExpression(value, groups) {
  if (!value.startsWith('=')) return null;
  for (const [key, candidates] of Object.entries(groups)) {
    const matched = candidates.some((candidate) => {
      const prefix = candidate.slice(0, -2);
      return new RegExp(`${prefix}\\(.*\\)`, 'i').test(value);
    });
    if (matched) return { key, exp: matched };
  }
  return null;
}

function updateExpressionCellInfo(event) {
  const input = this.textEl.el;
  const value = input.value;
  const exp = matchExpression(value, {
    cell: normalFormulas,
    db: databaseFormulas,
    date: dateFormulas,
    math: mathFormulas,
    str: stringFormulas,
    color: colorFormulas,
    condition: conditionalFormulas,
    judge: typeCheckFormulas,
  });
  const data = xs.data;
  if (exp != null && exp.key) {
    const start = input.selectionStart;
    const end = input.selectionEnd;
    if (start === end) {
      const left = value.indexOf('(');
      const right = value.lastIndexOf(')');
      console.log(left, right, start, end, start > left && end <= right);
      if (start > left && end <= right) {
        const selector = data.selector;
        data.expressionCellInfo = {
          ri: selector.ri,
          ci: selector.ci,
          text: this.inputText,
          type: exp.key,
          exp: exp.exp,
        };
      } else if (event.type === 'focus') {
        console.log(start, end, left, right);
        input.setSelectionRange(right - 1, right - 1);
        updateExpressionCellInfo.call(this, { ...event, type: 'custom' });
      } else {
        data.expressionCellInfo = null;
      }
    } else {
      data.expressionCellInfo = null;
    }
  } else {
    data.expressionCellInfo = null;
  }
}

function selectFormula(item) {
  const oldValue = this.inputText;
  const validator = this.validator;
  let caret = 0;
  if (validator && validator.type === 'list') {
    this.inputText = item;
    caret = this.inputText.length;
  } else {
    const index = oldValue.lastIndexOf('=');
    const prefix = oldValue.substring(0, index + 1);
    let rest = oldValue.substring(index + 1);
    rest = rest.indexOf(')') !== -1 ? rest.substring(rest.indexOf(')')) : '';
    this.inputText = `${prefix + item.key}(`;
    caret = this.inputText.length;
    this.inputText += `)${rest}`;
  }
  setValueAndFocus.call(this, this.inputText, caret);
}

function resetSuggestItems() {
  this.suggest.setItems(this.formulas);
}

function formatDate(date) {
  let month = date.getMonth() + 1;
  let day = date.getDate();
  if (month < 10) month = `0${month}`;
  if (day < 10) day = `0${day}`;
  return `${date.getFullYear()}-${month}-${day}`;
}

export default class Editor {
  constructor(formulas, viewFn, rowHeight, isReadOnly = false) {
    this.viewFn = viewFn;
    this.rowHeight = rowHeight;
    this.formulas = formulas;
    this.isReadOnly = isReadOnly;
    this.suggest = new Suggest(formulas, (item) => {
      selectFormula.call(this, item);
    });
    this.datepicker = new DatePicker();
    this.datepicker.change((date) => {
      this.setText(formatDate(date));
      this.clear();
    });
    this.areaEl = h('div', `${cssPrefix}-editor-area`).children(
      this.textEl = h('textarea', '')
        .on('input', (event) => onInput.call(this, event))
        .on('keydown', (event) => onKeyDown.call(this, event))
        .on('focus', (event) => onFocus.call(this, event))
        .on('click', (event) => onClick.call(this, event))
        .on('blur', () => onBlur.call(this)),
      this.textlineEl = h('div', 'textline'),
      this.suggest.el,
      this.datepicker.el,
    ).on('mousemove.stop', () => {}).on('mousedown.stop', () => {});
    this.el = h('div', `${cssPrefix}-editor`).child(this.areaEl).hide();
    this.suggest.bindInputEvents(this.textEl);
    this.areaOffset = null;
    this.freeze = { w: 0, h: 0 };
    this.cell = null;
    this.inputText = '';
    this.change = () => {};
  }

  setFreezeLengths(width, height) {
    this.freeze.w = width;
    this.freeze.h = height;
  }

  clear() {
    if (this.inputText !== '') this.change('finished', this.inputText);
    this.cell = null;
    this.areaOffset = null;
    this.inputText = '';
    this.el.hide();
    this.textEl.val('');
    this.textlineEl.html('');
    resetSuggestItems.call(this);
    this.datepicker.hide();
    xs.data.expressionCellInfo = null;
    initialInput = null;
  }

  setOffset(area, position = 'top') {
    const input = this.textEl;
    const areaEl = this.areaEl;
    const suggest = this.suggest;
    const freeze = this.freeze;
    const el = this.el;
    if (area) {
      this.areaOffset = area;
      const { left: areaLeft, top: areaTop, width, height } = area;
      const offset = { left: 0, top: 0 };
      if (!(freeze.w > area.l && freeze.h > area.t)) {
        if (freeze.w < area.l && freeze.h < area.t) {
          offset.left = freeze.w;
          offset.top = freeze.h;
        } else if (freeze.w > area.l) {
          offset.top = freeze.h;
        } else if (freeze.h > area.t) {
          offset.left = freeze.w;
        }
      }
      el.offset(offset);
      areaEl.offset({ left: areaLeft - offset.left - 0.8, top: areaTop - offset.top - 0.8 });
      input.offset({ width: width - 9 + 0.8, height: height - 3 + 0.8 });
      const suggestOffset = { left: 0 };
      suggestOffset[position] = height;
      suggest.setOffset(suggestOffset);
      suggest.hide();
    }
  }

  setCellLayer(cell) {
    const el = this.el;
    if (!(this.isReadOnly || (cell && cell.readOnly))) {
      if (cell != null && cell.display && ['richText', 'barcode', 'qrcode', 'img'].includes(cell.display)) {
        el.hide();
      } else {
        el.show();
        const text = cell && cell.text;
        this.cell = cell;
        if (expressionType(text) === EXP_VALUE) {
          this.textEl.removeAttr('readOnly');
          this.setText(text);
        } else {
          this.textEl.attr('readOnly', true);
          this.setText('');
          el.hide();
        }
      }
    }
  }

  setCell(cell, validator, options = {}) {
    if (
      (!this.isReadOnly || (cell && cell.text)) &&
      (!cell || !cell.readOnly || (cell && cell.text)) &&
      (cell == null || !cell.display || !['richText', 'barcode', 'qrcode', 'img'].includes(cell.display))
    ) {
      const el = this.el;
      const datepicker = this.datepicker;
      const suggest = this.suggest;
      this.textEl.removeAttr('readOnly');
      el.show();
      this.cell = cell;
      let value = cell && cell.text;
      if (!value || value.trim().length === 0) value = '';
      this.setText(value);
      if (options.source === 'tableCellInput' && value === '=') suggest.search('');
      expressionType(value);
      this.validator = validator;
      if (validator) {
        const type = validator.type;
        if (type === 'date') {
          datepicker.show();
          if (!/^\s*$/.test(text)) datepicker.setValue(text);
        }
        if (type === 'list') {
          const values = validator.values;
          suggest.setItems(values.call(validator));
          suggest.search('');
        }
      }
      if (this.isReadOnly) this.textEl.attr('readOnly', true);
      if (cell && cell.readOnly) this.textEl.attr('readOnly', true);
    }
  }

  setText(value, position) {
    this.inputText = value;
    if (!position) position = value.length;
    setValueAndFocus.call(this, value, position);
    adjustTextArea.call(this);
  }

  updateProp(prop) {
    const { error, text } = prop;
    if (error === true) {
      this.areaEl.addClass('error');
      this.textEl.attr('readOnly', true);
      setTimeout(() => {
        this.textEl.removeAttr('readOnly');
        let position = text.length;
        if (text.indexOf('(') > 0) position = text.indexOf('(');
        this.setText(text, ++position);
        this.areaEl.removeClass('error');
      }, 2000);
    } else {
      this.areaEl.removeClass('error');
    }
  }
}
