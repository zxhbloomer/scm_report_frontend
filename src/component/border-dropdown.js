import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Icon from './icon.js';
import TitleDropdown from './title-dropdown.js';
import BorderPalette from './border-palette.js';

export default class BorderDropdown extends TitleDropdown {
  constructor() {
    const icon = new Icon('border-all');
    const palette = new BorderPalette();
    let instance;
    palette.change = (border) => {
      instance.change(border);
      icon.iconNameEl.el.className = `${cssPrefix}-icon-img border-${border.mode}`;
      instance.border = border;
      instance.hide();
    };
    super(icon, 'auto', true, 'bottom-left', palette.el);
    instance = this;
    this.border = { mode: 'all', style: 'thin', color: '#000' };
  }

  selfClick() {
    this.change(this.border);
  }
}
