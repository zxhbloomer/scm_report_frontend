import { createElement as h } from './element.js';

export default class FormModal {
  constructor(title, width = '800px', height = '85%', className = 'modal-default') {
    this.ok = function() {};
    const el = h('div').css('display', 'none');
    const mask = h('div', 'ty-modal-mask');
    const warp = h('div', 'ty-modal-warp');
    const modalDiv = h('div', `ty-modal ${className}`).css('width', width).css('height', height);
    this.modalDiv = modalDiv;
    const clear = h('div', 'ty-modal-clear');
    const content = h('div', 'ty-modal-content');
    const closeButton = h('button', 'ty-modal-close').child(h('span').html('×')).on('click', () => { this.close(); });
    const header = h('div', 'header').child(h('div', 'title').html(title));
    const spin = h('div', 'spin').css('height', '100%');
    const body = h('div', 'body').child(spin);
    this.formParent = spin;
    const footer = h('div', 'footer');
    const closeFooter = h('button', 'ty-button').child(h('span').html('关闭')).on('click', () => { this.close(); });
    const okButton = h('button', 'ty-button').child(h('span').html('确认')).on('click', () => { this.ok(); });
    footer.children(closeFooter, okButton);
    content.children(closeButton, header, body, footer);
    modalDiv.children(clear, content, clear);
    warp.child(modalDiv);
    el.children(mask, warp);
    this.el = el;
    window.document.body.appendChild(el.el);
  }
  close() { this.el.hide(); }
  show() { this.el.show(); }
}
