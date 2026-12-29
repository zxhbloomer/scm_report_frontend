import { Element, createElement as h } from './element.js';
import { bindClickoutside, unbindClickoutside } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export default class TitleDropdown extends Element {
  constructor(title, width, arrowLeft, containerClass, ...otherDropdowns) {
    super('div', `${cssPrefix}-dropdown ${containerClass}`);
    this.title = title;
    this.handleOtherDropdown(otherDropdowns);
    this.change = () => {};
    if (typeof title === 'string') {
      this.title = h('div', `${cssPrefix}-dropdown-title`).child(title);
    } else if (arrowLeft) {
      this.title.addClass('arrow-left').on('click', () => {
        this.selfClick();
      });
    }
    this.contentEl = h('div', `${cssPrefix}-dropdown-content`)
      .children(...otherDropdowns)
      .css('width', width)
      .hide();
    this.headerEl = h('div', `${cssPrefix}-dropdown-header`);
    this.headerEl.children(
      this.title,
      arrowLeft
        ? h('div', `${cssPrefix}-icon arrow-right`).on('click', () => {
            if (this.contentEl.css('display') !== 'block') this.show();
            else this.hide();
          }).child(h('div', `${cssPrefix}-icon-img arrow-down`))
        : '',
    );
    if (!arrowLeft) {
      this.headerEl.on('click', () => {
        if (this.contentEl.css('display') !== 'block') this.show();
        else this.hide();
      });
    }
    this.children(this.headerEl, this.contentEl);
  }

  addDropdownClass(name) {
    this.addClass(name);
    return this;
  }

  setTitle(title) {
    this.title.html(title);
    this.hide();
  }

  show() {
    this.contentEl.show();
    this.parent().active();
    bindClickoutside(this.parent(), () => this.hide());
  }

  hide() {
    this.parent().active(false);
    this.contentEl.hide();
    unbindClickoutside(this.parent());
  }

  handleOtherDropdown() {}
}
