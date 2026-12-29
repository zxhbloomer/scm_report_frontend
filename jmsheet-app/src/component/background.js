import getRepeat from '../jmsheet/module-107.js';

export default class Background {
  constructor(config) {
    if (config) this.init(config);
    else this.exist = false;
    this.width = '';
    this.height = '';
  }
  init(config) {
    if (!config) {
      this.exist = false;
      console.log('背景图片无');
      return;
    }
    const { div, base, path, width, height } = config;
    const repeat = getRepeat(config);
    this.div = div;
    this.base = base;
    this.path = path;
    if (!path) {
      this.div.cssRemoveKeys(['background-image']);
      this.exist = false;
      return;
    }
    this.exist = true;
    let source = this.path;
    if (source.indexOf('http') < 0) source = this.base + source;
    this.div.css('backgroundImage', `url('${source}')`);
    this.setRepeat(repeat);
    this.setSize(width, height);
  }
  setRepeat(repeat) {
    this.repeat = repeat;
    if (repeat) this.div.css('backgroundRepeat', repeat);
    else this.div.css('backgroundRepeat', 'no-repeat');
  }
  setSize(width, height) {
    this.width = width;
    this.height = height;
    const size = `${this.numberSize2px(width)} ${this.numberSize2px(height)}`;
    this.div.css('backgroundSize', size);
  }
  numberSize2px(value) {
    if (!value) return 'auto';
    const text = `${value}`;
    if (text.indexOf('%') > 0) return value;
    if (text.indexOf('px') < 0) return `${value}px`;
    return value;
  }
  getInfo() {
    return this.exist === true && { path: this.path, repeat: getRepeat(this), width: this.width, height: this.height };
  }
  setPosition(value) {
    if (value == 1) {
      this.div.css('backgroundPosition', '0 0');
      this.top = 0;
      this.left = 0;
    } else {
      this.div.css('backgroundPosition', '58px 24px');
      this.top = 24;
      this.left = 58;
    }
  }
  changePositionOfScroll(left, top) {
    const y = `${this.top - top}px`;
    const x = `${this.left - left}px`;
    this.div.css('backgroundPosition', `${x} ${y}`);
  }
}
