import Icon from './icon.js';
import TitleDropdown from './title-dropdown.js';
import ColorPalette from './color-palette.js';


export default class ColorDropdown extends TitleDropdown {
  constructor(tag, color, arrowLeft) {
    const title = new Icon(tag)
      .css('height', '16px')
      .css('border-bottom', `3px solid ${color}`);
    const palette = new ColorPalette();
    let instance;
    palette.change = (selected) => {
      const nextColor = typeof selected === 'string' ? selected : selected.color;
      instance.change(nextColor);
      instance.setTitle(nextColor);
      instance.hide();
    };
    super(title, 'auto', Boolean(arrowLeft), 'bottom-left', palette.el);
    instance = this;
    this.colorPalette = palette;
    this.currentColor = color;
  }

  selfClick() {
    this.change(this.currentColor);
  }

  setTitle(color) {
    this.title.css('border-color', color);
    this.colorPalette.initColor(color);
    this.currentColor = color;
  }
}
