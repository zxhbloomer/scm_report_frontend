import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import Icon from './icon.js';
import Dropdown from './dropdown.js';

const lineStyles = [
    [
        "thin",
        '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="1" style="user-select: none;"><line x1="0" y1="0.5" x2="50" y2="0.5" stroke-width="1" stroke="black" style="user-select: none;"></line></svg>'
    ],
    [
        "medium",
        '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="2" style="user-select: none;"><line x1="0" y1="1.0" x2="50" y2="1.0" stroke-width="2" stroke="black" style="user-select: none;"></line></svg>'
    ],
    [
        "thick",
        '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="3" style="user-select: none;"><line x1="0" y1="1.5" x2="50" y2="1.5" stroke-width="3" stroke="black" style="user-select: none;"></line></svg>'
    ],
    [
        "dashed",
        '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="1" style="user-select: none;"><line x1="0" y1="0.5" x2="50" y2="0.5" stroke-width="1" stroke="black" stroke-dasharray="2" style="user-select: none;"></line></svg>'
    ],
    [
        "dotted",
        '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="1" style="user-select: none;"><line x1="0" y1="0.5" x2="50" y2="0.5" stroke-width="1" stroke="black" stroke-dasharray="1" style="user-select: none;"></line></svg>'
    ]
];

export default class LineStyleDropdown extends Dropdown {
  constructor(initialStyle) {
    const title = new Icon('line-type');
    let activeIndex = 0;
    let instance;
    const options = lineStyles.map((style, index) => h('div', `${cssPrefix}-item state ${initialStyle === style[0] ? 'checked' : ''}`)
      .on('click', () => {
        options[activeIndex].toggle('checked');
        options[index].toggle('checked');
        activeIndex = index;
        instance.hide();
        instance.change(style);
      })
      .child(h('div', `${cssPrefix}-line-type`).htmlNoCheck(style[1])));
    super(title, 'auto', false, 'bottom-left', ...options);
    instance = this;
  }
}
