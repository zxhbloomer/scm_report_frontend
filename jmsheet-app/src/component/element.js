// 原生 DOM 包装基类；方法语义以积木二开后的 module-0 为准，不采用参考仓的旧安全实现。
import filterXSS from 'xss';

export class Element {
  constructor(tag, className = '') {
    if (typeof tag === 'string') {
      this.el = document.createElement(tag);
      this.el.className = className;
    } else {
      this.el = tag;
    }
    this.data = {};
  }

  data(key, value) {
    if (value !== undefined) {
      this.data[key] = value;
      return this;
    }
    return this.data[key];
  }

  on(eventNames, handler) {
    const [first, ...options] = eventNames.split('.');
    let eventName = first;
    if (eventName === 'mousewheel' && /Firefox/i.test(window.navigator.userAgent)) {
      eventName = 'DOMMouseScroll';
    }
    this.el.addEventListener(eventName, (event) => {
      handler(event);
      for (const option of options) {
        if (option === 'left' && event.button !== 0) return;
        if (option === 'right' && event.button !== 2) return;
        if (option === 'stop') event.stopPropagation();
      }
    });
    return this;
  }

  offset(value) {
    if (value !== undefined) {
      for (const key of Object.keys(value)) this.css(key, `${value[key]}px`);
      return this;
    }
    const {
      offsetTop, offsetLeft, offsetHeight, offsetWidth,
    } = this.el;
    return {
      top: offsetTop, left: offsetLeft, height: offsetHeight, width: offsetWidth,
    };
  }

  scroll(value) {
    const { el } = this;
    if (value !== undefined) {
      if (value.left !== undefined) el.scrollLeft = value.left;
      if (value.top !== undefined) el.scrollTop = value.top;
    }
    return { left: el.scrollLeft, top: el.scrollTop };
  }

  box() {
    return this.el.getBoundingClientRect();
  }

  parent() {
    return new Element(this.el.parentNode);
  }

  children(...children) {
    if (children.length === 0) return this.el.childNodes;
    children.forEach((child) => this.child(child));
    return this;
  }

  prepend(child) {
    const { el } = this;
    if (el.children.length > 0) el.insertBefore(child.el, el.firstChild);
    else el.appendChild(child.el);
    return this;
  }

  removeEl(child) {
    this.el.removeChild(child.el);
    return this;
  }

  child(child) {
    let node = child;
    if (typeof child === 'string') node = document.createTextNode(child);
    else if (child instanceof Element) node = child.el;
    this.el.appendChild(node);
    return this;
  }

  childClone(child) {
    let node = child;
    if (child instanceof Element) node = child.el;
    const clone = node.cloneNode(true);
    this.copyLoadEvent(clone);
    this.el.appendChild(clone);
    return this;
  }

  // 表格行的首格为异步加载图片时，补挂尺寸约束监听，避免复制行后丢失。
  copyLoadEvent(node) {
    if (node.nodeName.toLowerCase() !== 'tr') return;
    for (const cell of node.childNodes) {
      const children = cell.childNodes;
      if (!children.length) continue;
      if (children[0].nodeName.toLowerCase() === 'img') {
        const image = children[0];
        image.addEventListener('load', (event) => {
          const widthLimit = image.getAttribute('rw');
          const heightLimit = image.getAttribute('rh');
          const target = event.currentTarget;
          if (target.naturalWidth < Number(widthLimit || 0)) target.style.width = 'auto';
          if (target.naturalHeight < Number(heightLimit || 0)) target.style.height = 'auto';
        });
      }
    }
  }

  contains(node) { return this.el.contains(node); }

  className(value) {
    if (value !== undefined) {
      this.el.className = value;
      return this;
    }
    return this.el.className;
  }

  addClass(name) { this.el.classList.add(name); return this; }
  hasClass(name) { return this.el.classList.contains(name); }
  removeClass(name) { this.el.classList.remove(name); return this; }
  toggle(name = 'active') { return this.toggleClass(name); }
  toggleClass(name) { return this.el.classList.toggle(name); }
  active(active = true, name = 'active') {
    if (active) this.addClass(name);
    else this.removeClass(name);
    return this;
  }
  checked(checked = true) { return this.active(checked, 'checked'); }
  disabled(disabled = true) {
    if (disabled) this.addClass('disabled');
    else this.removeClass('disabled');
    return this;
  }

  attr(name, value) {
    if (value !== undefined) {
      this.el.setAttribute(name, value);
    } else if (typeof name === 'string') {
      return this.el.getAttribute(name);
    } else {
      for (const key of Object.keys(name)) this.el.setAttribute(key, name[key]);
    }
    return this;
  }
  removeAttr(name) { this.el.removeAttribute(name); return this; }

  // 与积木原件一致：普通写入经过 XSS 过滤，绕过滤写入只开放给独立的 htmlNoCheck。
  html(value) {
    if (value === undefined) return this.el.innerHTML;
    this.el.innerHTML = value === 0 ? value : filterXSS(value);
    return this;
  }
  htmlNoCheck(value) {
    if (value === undefined) return this.el.innerHTML;
    this.el.innerHTML = value;
    return this;
  }
  val(value) {
    if (value === undefined) return this.el.value;
    this.el.value = value;
    return this;
  }
  cssRemoveKeys(...keys) {
    keys.forEach((key) => this.el.style.removeProperty(key));
    return this;
  }
  css(name, value) {
    if (value === undefined && typeof name !== 'string') {
      for (const key of Object.keys(name)) this.el.style[key] = name[key];
      return this;
    }
    if (value !== undefined) {
      this.el.style[name] = value;
      return this;
    }
    return this.el.style[name];
  }
  computedStyle() { return window.getComputedStyle(this.el, null); }
  show() { return this.css('display', 'block'); }
  hide() { return this.css('display', 'none'); }
}

export function createElement(tag, className = '') { return new Element(tag, className); }
export default Element;
