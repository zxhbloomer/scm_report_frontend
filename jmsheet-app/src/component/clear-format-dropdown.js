import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { translate } from '../core/i18n.js';
import Icon from './icon.js';
import Dropdown from './dropdown.js';

const clearFormatItems = [
    {
        key: "clearformat"
    },
    {
        key: "clearConfigAndFormat"
    }
];

export default class ClearFormatDropdown extends Dropdown {
  constructor() {
    let instance;
    const options = clearFormatItems.map((item) => {
      const option = h('div', `${cssPrefix}-item`);
      option.on('click', () => {
        instance.hide();
        instance.change(item);
      });
      return option.child(translate(`toolbar.${item.key.replace(/-[a-z]/g, (part) => part[1].toUpperCase())}`));
    });
    super(new Icon('clearformat'), '115px', true, 'bottom-left', ...options);
    instance = this;
  }
}
