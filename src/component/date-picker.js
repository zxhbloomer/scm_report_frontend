import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { translate } from '../core/i18n.js';
import Icon from './icon.js';

function changeMonth(date, amount) {
  date.setMonth(date.getMonth() + amount);
}

function startOfWeek(base, index) {
  const date = new Date(base);
  date.setDate(index - base.getDay() + 1);
  return date;
}

export class Calendar {
  constructor(value) {
    this.value = value;
    this.cvalue = new Date(value);
    this.headerLeftEl = h('div', 'calendar-header-left');
    this.bodyEl = h('tbody', '');
    this.buildAll();
    this.el = h('div', `${cssPrefix}-calendar`).children(
      h('div', 'calendar-header').children(
        this.headerLeftEl,
        h('div', 'calendar-header-right').children(
          h('a', 'calendar-prev').on('click.stop', () => this.prev()).child(new Icon('chevron-left')),
          h('a', 'calendar-next').on('click.stop', () => this.next()).child(new Icon('chevron-right')),
        ),
      ),
      h('table', 'calendar-body').children(
        h('thead', '').child(
          h('tr', '').children(
            ...translate('calendar.weeks').map((week) => h('th', 'cell').child(week)),
          ),
        ),
        this.bodyEl,
      ),
    );
    this.selectChange = () => {};
  }

  setValue(value) {
    this.value = value;
    this.cvalue = new Date(value);
    this.buildAll();
  }

  prev() {
    changeMonth(this.value, -1);
    this.buildAll();
  }

  next() {
    changeMonth(this.value, 1);
    this.buildAll();
  }

  buildAll() {
    this.buildHeaderLeft();
    this.buildBody();
  }

  buildHeaderLeft() {
    this.headerLeftEl.html(`${translate('calendar.months')[this.value.getMonth()]} ${this.value.getFullYear()}`);
  }

  buildBody() {
    const buildGrid = (year, month, cvalue) => {
      const base = new Date(year, month, 1, 23, 59, 59);
      const grid = [[], [], [], [], [], []];
      for (let row = 0; row < 6; row += 1) {
        for (let col = 0; col < 7; col += 1) {
          const date = startOfWeek(base, 7 * row + col);
          grid[row][col] = {
            d: date,
            disabled: date.getMonth() !== month,
            active: date.getMonth() === cvalue.getMonth() && date.getDate() === cvalue.getDate(),
          };
        }
      }
      return grid;
    };
    const grid = buildGrid(this.value.getFullYear(), this.value.getMonth(), this.cvalue);
    const rows = grid.map((cells) => {
      const columns = cells.map((cell) => {
        let className = 'cell';
        if (cell.disabled) className += ' disabled';
        if (cell.active) className += ' active';
        return h('td', '').child(
          h('div', className)
            .on('click.stop', () => {
              this.selectChange(cell.d);
            })
            .child(cell.d.getDate().toString()),
        );
      });
      return h('tr', '').children(...columns);
    });
    this.bodyEl.html('').children(...rows);
  }
}

export default class DatePicker {
  constructor() {
    this.calendar = new Calendar(new Date());
    this.el = h('div', `${cssPrefix}-datepicker`).child(this.calendar.el).hide();
  }

  setValue(value) {
    const calendar = this.calendar;
    if (typeof value === 'string') {
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(value)) {
        calendar.setValue(new Date(value.replace(new RegExp('-', 'g'), '/')));
      }
    } else if (value instanceof Date) {
      calendar.setValue(value);
    }
    return this;
  }

  change(callback) {
    this.calendar.selectChange = (date) => {
      callback(date);
      this.hide();
    };
  }

  show() {
    this.el.show();
  }

  hide() {
    this.el.hide();
  }
}
