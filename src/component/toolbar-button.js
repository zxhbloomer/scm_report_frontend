import { createElement as h } from './element.js';
import { bind } from './event.js';
import { translate } from '../core/i18n.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Icon from './icon.js';

export class ToolbarButton {
  constructor(tag, shortcut, value, acceptParam) {
    this.tip = translate(`toolbar.${tag.replace(/-[a-z]/g, (part) => part[1].toUpperCase())}`);
    this.tag = tag;
    this.shortcut = shortcut;
    this.value = value;
    this.acceptParam = acceptParam;
    this.el = this.element();
    this.change = () => {};
    this.save = () => {};
  }

  element() {
    const tip = this.tip;
    return h('div', `${cssPrefix}-toolbar-btn`).on('mouseenter', (event) => {
      if (!event.target.classList.contains('active')) {
        const rect = event.target.getBoundingClientRect();
        const { left, top, width, height } = rect;
        const tooltip = h('div', `${cssPrefix}-tooltip`).html(tip).show();
        document.body.appendChild(tooltip.el);
        const box = tooltip.box();
        tooltip.css('left', `${left + width / 2 - box.width / 2}px`).css('top', `${top + height + 2}px`);
        bind(event.target, 'mouseleave', () => {
          if (document.body.contains(tooltip.el)) document.body.removeChild(tooltip.el);
        });
        bind(event.target, 'click', () => {
          if (document.body.contains(tooltip.el)) document.body.removeChild(tooltip.el);
        });
      }
    }).attr('data-tooltip', tip);
  }

  setState() {}
}

export class ToolbarDropdownButton extends ToolbarButton {
  dropdown() {}

  getValue(value) {
    return value;
  }

  element() {
    const tag = this.tag;
    this.dd = this.dropdown();
    this.dd.change = (value) => this.change(tag, this.getValue(value));
    return super.element().child(this.dd);
  }

  setState(value) {
    if (value) {
      this.value = value;
      this.dd.setTitle(value);
    }
  }
}

export class ToolbarToggleButton extends ToolbarButton {
  element() {
    const tag = this.tag;
    const limited = x.spreadsheet.isLimitUse && tag === 'freeze';
    const stateClass = limited ? 'forbidden' : 'enabled';
    const el = super.element().addClass(stateClass).child(new Icon(tag));
    if (limited) {
      el.on('click', () => xs.sheet.custTip(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81')));
    } else {
      el.on('click', () => this.click());
    }
    return el;
  }

  click() { this.change(this.tag, this.toggle()); }
  setState(value) { this.el.active(value); }
  toggle() { return this.el.toggle(); }
  active() { return this.el.hasClass('active'); }
}

export class ToolbarLimitedToggleButton extends ToolbarButton {
  element() {
    const tag = this.tag;
    const limited = x.spreadsheet.isLimitUse && (tag === 'uploadExcel' || tag === 'view-setting');
    const stateClass = limited ? 'forbidden' : 'enabled';
    const el = super.element().addClass(stateClass).child(new Icon(tag));
    if (limited) {
      el.on('click', () => xs.sheet.custTip(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81')));
    } else {
      el.on('click', () => this.click());
    }
    return el;
  }

  click() { this.change(this.tag, this.toggle()); }
  setState(value) { this.el.active(value); }
  toggle() { return this.el.toggle(); }
  active() { return this.el.hasClass('active'); }
}

export class ToolbarCommandButton extends ToolbarButton {
  element() {
    return super.element().child(new Icon(this.tag)).on('click', () => this.change(this.tag));
  }

  setState(value) { this.el.disabled(value); }
}
