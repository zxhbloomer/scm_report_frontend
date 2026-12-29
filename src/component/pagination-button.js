import { createElement as h } from './element.js';
import { translate } from '../core/i18n.js';

export default class PaginationButton {
  constructor(tag) {
    this.tag = tag;
    this.change = () => {};
    const label = translate(`rpBar.${tag.replace(/-[a-z]/g, (part) => part[1].toUpperCase())}`);
    const wrapper = h('div', 'ty-bar-btn');
    const holder = h('div');
    const button = h('button', tag).html(label).on('click', () => this.change(this.tag));
    holder.child(button);
    wrapper.child(holder);
    this.el = wrapper;
    this.btn = button;
  }

  click() {
    console.log('click');
  }

  setState(state) {
    this.el.disabled(state);
  }
}
