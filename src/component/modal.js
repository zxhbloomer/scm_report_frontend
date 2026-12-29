import { createElement as h } from './element.js';
import { bind, unbind } from './event.js';
import Icon from './icon.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

export default class Modal {
  constructor(title, contents, width = '600px') {
    this.title = title;
    this.titleSpan = h('span').html(this.title);
    this.el = h('div', `${cssPrefix}-modal`)
      .css('width', width)
      .children(
        h('div', `${cssPrefix}-modal-header`)
          .children(new Icon('close').on('click.stop', () => this.hide()), this.titleSpan),
        h('div', `${cssPrefix}-modal-content`).children(...contents),
      )
      .hide();
  }

  setTitleText(title) {
    this.titleSpan.html(title);
  }

  setModalWidth(width) {
    this.el.css('width', width);
  }

  show() {
    this.dimmer = h('div', `${cssPrefix}-dimmer active`);
    document.body.appendChild(this.dimmer.el);
    const { width, height } = this.el.show().box();
    const { clientHeight, clientWidth } = document.documentElement;
    this.el.offset({
      left: (clientWidth - width) / 2,
      top: (clientHeight - height) / 3,
    });
    window.xkeydownEsc = (event) => {
      if (event.keyCode === 27) this.hide();
    };
    bind(window, 'keydown', window.xkeydownEsc);
  }

  hide() {
    this.el.hide();
    document.body.removeChild(this.dimmer.el);
    unbind(window, 'keydown', window.xkeydownEsc);
    delete window.xkeydownEsc;
  }
}
