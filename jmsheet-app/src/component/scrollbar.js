import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

/**
 * Scrollable viewport strip restored from the production bundle.
 *
 * JimuReport adds disabled state, vertical bottom positioning, height parsing,
 * and an adjustable header offset (`increase`).
 */
export default class Scrollbar {
  constructor(vertical) {
    this.vertical = vertical;
    this.moveFn = null;
    this.disabled = false;
    this.el = h('div', `${cssPrefix}-scrollbar ${vertical ? 'vertical' : 'horizontal'}`)
      .child((this.contentEl = h('div', '')))
      .on('mousemove.stop', () => {})
      .on('scroll.stop', (event) => {
        const { target } = event;
        const { scrollTop, scrollLeft } = target;
        if (this.moveFn) {
          this.moveFn(this.vertical ? scrollTop : scrollLeft, event);
        }
      });
    this.increase = 0;
  }

  setDisabled(disabled) {
    this.disabled = disabled;
    if (disabled == 1) this.el.hide();
    else this.el.show();
  }

  move(position) {
    this.el.scroll(position);
    return this;
  }

  scroll() {
    return this.el.scroll();
  }

  set(distance, contentDistance, headerOffset = 0) {
    if (this.disabled === false) {
      const visibleSize = distance - 1;
      if (contentDistance > visibleSize) {
        const sizeProperty = this.vertical ? 'height' : 'width';
        this.el.css(sizeProperty, `${visibleSize - 15 + this.increase}px`).show();
        this.contentEl
          .css(this.vertical ? 'width' : 'height', '1px')
          .css(sizeProperty, `${contentDistance}px`);
        if (this.vertical) {
          this.bottom(`${visibleSize - 15 + headerOffset + this.increase}`);
        }
      } else {
        this.el.hide();
      }
    }
    return this;
  }

  bottom(position) {
    this.el.css('bottom', 'calc(100% - ' + position + 'px)');
  }

  height() {
    const height = this.el.css('height');
    return parseInt(height.replace('px', ''));
  }

  setIncreaseNum(increase) {
    this.increase = parseInt(increase);
  }
}
