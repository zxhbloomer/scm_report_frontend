import { Element, createElement as h } from './element.js';
import { bindClickoutside, unbindClickoutside } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { translate } from '../core/i18n.js';

export class Button extends Element {
  constructor(key, type = '') {
    super('div', `${cssPrefix}-button ${type}`);
    this.child(translate(`button.${key}`));
  }
}

function renderSortOption(type) {
  return h('div', `${cssPrefix}-item state`)
    .child(translate(`sort.${type}`))
    .on('click.stop', () => this.itemClick(type));
}

function renderDivider() {
  return h('div', `${cssPrefix}-item divider`);
}

function renderFilterValues(values) {
  this.filterbEl.html('');
  Object.keys(values).forEach((key, index) => {
    const checked = this.filterValues.includes(key) ? 'checked' : '';
    this.filterbEl.child(h('div', `${cssPrefix}-item state ${checked}`)
      .on('click.stop', () => this.filterClick(index, key))
      .children(key === '' ? translate('filter.empty') : key, h('div', 'label').html(`(${values[key]})`)));
  });
}

function renderFilterHeader() {
  this.filterhEl.html(`${this.filterValues.length} / ${this.values.length}`);
  this.filterhEl.checked(this.filterValues.length === this.values.length);
}

export default class SortFilter {
  constructor() {
    this.filterbEl = h('div', `${cssPrefix}-body`);
    this.filterhEl = h('div', `${cssPrefix}-header state`)
      .on('click.stop', () => this.filterClick(0, 'all'));
    this.el = h('div', `${cssPrefix}-sort-filter`).children(
      this.sortAscEl = renderSortOption.call(this, 'asc'),
      this.sortDescEl = renderSortOption.call(this, 'desc'),
      renderDivider(),
      h('div', `${cssPrefix}-filter`).children(this.filterhEl, this.filterbEl),
      h('div', `${cssPrefix}-buttons`).children(
        new Button('cancel').on('click', () => this.btnClick('cancel')),
        new Button('ok', 'primary').on('click', () => this.btnClick('ok'))
      )
    ).hide();
    this.ci = null;
    this.sortDesc = null;
    this.values = null;
    this.filterValues = [];
  }

  btnClick(type) {
    if (type === 'ok') {
      const ci = this.ci;
      const typeValue = this.sort;
      const filterValues = this.filterValues;
      if (this.ok) this.ok(ci, typeValue, 'in', filterValues);
    }
    this.hide();
  }

  itemClick(type) {
    this.sort = type;
    this.sortAscEl.checked(type === 'asc');
    this.sortDescEl.checked(type === 'desc');
  }

  filterClick(index, key) {
    const body = this.filterbEl;
    let filterValues = this.filterValues;
    const values = this.values;
    const items = body.children();
    if (key === 'all') {
      if (items.length === filterValues.length) {
        this.filterValues = [];
        items.forEach((item) => h(item).checked(false));
      } else {
        this.filterValues = Array.from(values);
        items.forEach((item) => h(item).checked(true));
      }
    } else if (h(items[index]).toggle('checked')) {
      filterValues.push(key);
    } else {
      filterValues.splice(filterValues.findIndex((value) => value === key), 1);
    }
    renderFilterHeader.call(this);
  }

  set(ci, values, filter, sort) {
    this.ci = ci;
    const asc = this.sortAscEl;
    const desc = this.sortDescEl;
    if (sort !== null) {
      this.sort = sort.order;
      asc.checked(sort.asc());
      desc.checked(sort.desc());
    } else {
      this.sortDesc = null;
      asc.checked(false);
      desc.checked(false);
    }
    this.values = Object.keys(values);
    this.filterValues = filter ? Array.from(filter.value) : Object.keys(values);
    renderFilterValues.call(this, values);
    renderFilterHeader.call(this);
  }

  setOffset(offset) {
    this.el.offset(offset).show();
    let clicks = 1;
    bindClickoutside(this.el, () => {
      if (clicks <= 0) this.hide();
      clicks -= 1;
    });
  }

  show() {
    this.el.show();
  }

  hide() {
    this.el.hide();
    unbindClickoutside(this.el);
  }
}
