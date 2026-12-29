import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { translate } from '../core/i18n.js';
import Icon from './icon.js';
import Dropdown from './dropdown.js';

const codeItems = [
    {
        key: "qrcode"
    },
    {
        key: "barcode"
    }
];
const upgradeTip = "此功能，需要升级企业版本！";

export default class QrcodeDropdown extends Dropdown {
  constructor() {
    let instance;
    const options = codeItems.map((item) => {
      console.log('it:', item);
      const limited = window.x.spreadsheet.isLimitUse && (item.key === 'qrcode' || item.key === 'barcode');
      const option = h('div', `${cssPrefix}-item`);
      if (limited) {
        option.addClass('forbidden');
        option.on('click', () => {
          window.xs.sheet.custTip(upgradeTip);
        });
      } else {
        option.on('click', () => {
          instance.hide();
          instance.change(item);
        });
      }
      return option.child(translate(`toolbar.${item.key.replace(/-[a-z]/g, (part) => part[1].toUpperCase())}`));
    });
    super(new Icon('qrcode'), '150px', true, 'bottom-left', ...options);
    instance = this;
  }
}
