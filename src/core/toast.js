import { createElement } from '../component/element.js';

/** Legacy transient notice; caller supplies its display duration. */
export class Toast {
  constructor(message) {
    this.msg = message;
    this.flag = false;
  }

  show(delay) {
    const container = createElement('div', 'ty-msg-container');
    const notice = createElement('div', 'ty-msg-notice');
    const content = createElement('div', 'ty-msg-content');
    const inlineBlock = createElement('div');
    inlineBlock.css('display', 'inline-block');
    inlineBlock.children(
      createElement('span', 'ty-msg-icon').html('!'),
      createElement('span').html(this.msg),
    );
    content.children(inlineBlock);
    notice.children(content);
    container.children(notice);
    document.body.appendChild(container.el);
    this.tipContainer = container;
    setTimeout(() => {
      document.body.removeChild(this.tipContainer.el);
    }, delay);
  }
}

export default Toast;
