import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Icon from './icon.js';
import Dropdown from './dropdown.js';

const helpItems = [
    {
        text: "产品官网",
        href: "http://www.jimureport.com"
    },
    {
        text: "视频教程",
        href: "http://www.jimureport.com/doc/video"
    },
    {
        text: "帮助文档",
        href: "https://help.jeecg.com/jimureport"
    },
    {
        text: "BUG反馈",
        href: "https://github.com/jeecgboot/JimuReport/issues/new"
    },
    {
        text: "版本信息",
        flag: "version"
    }
];

export default class HelpDropdown extends Dropdown {
  constructor() {
    const options = helpItems.map((item) => h('div', `${cssPrefix}-item`)
      .on('click', () => {
        if (item.flag === 'version') window.xs.sheet.onSettingEvent('showLicense');
        else window.open(item.href);
      })
      .child(item.text));
    super(new Icon('help'), '80px', true, 'bottom-left', ...options);
  }
}
