import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

const themePlaceholders = [
  '#ffffff', '#000100', '#e7e5e6', '#445569', '#5b9cd6',
  '#ed7d31', '#a5a5a5', '#ffc001', '#4371c6', '#71ae47',
];

const themeColors = [
  ['#f2f2f2', '#7f7f7f', '#d0cecf', '#d5dce4', '#deeaf6', '#fce5d5', '#ededed', '#fff2cd', '#d9e2f3', '#e3efd9'],
  ['#d8d8d8', '#595959', '#afabac', '#adb8ca', '#bdd7ee', '#f7ccac', '#dbdbdb', '#ffe59a', '#b3c6e7', '#c5e0b3'],
  ['#bfbfbf', '#3f3f3f', '#756f6f', '#8596b0', '#9cc2e6', '#f4b184', '#c9c9c9', '#fed964', '#8eaada', '#a7d08c'],
  ['#a5a5a5', '#262626', '#3a3839', '#333f4f', '#2e75b5', '#c45a10', '#7b7b7b', '#bf8e01', '#2f5596', '#538136'],
  ['#7f7f7f', '#0c0c0c', '#171516', '#222a35', '#1f4e7a', '#843c0a', '#525252', '#7e6000', '#203864', '#365624'],
];

const standardColors = [
  '#c00000', '#fe0000', '#fdc101', '#ffff01', '#93d051',
  '#00b04e', '#01b0f1', '#0170c1', '#012060', '#7030a0',
];

function colorCell(palette, color) {
  return h('td', '').child(
    h('div', `${cssPrefix}-color-palette-cell`)
      .on('click.stop', () => palette.change(color))
      .css('background-color', color),
  );
}

export default class ColorPalette {
  constructor() {
    this.el = h('div', `${cssPrefix}-color-palette`);
    this.change = () => {};
    const rows = [
      h('tr', `${cssPrefix}-theme-color-placeholders`).children(
        ...themePlaceholders.map((color) => colorCell(this, color)),
      ),
      ...themeColors.map((colors) => h('tr', `${cssPrefix}-theme-colors`).children(
        ...colors.map((color) => colorCell(this, color)),
      )),
      h('tr', `${cssPrefix}-standard-colors`).children(
        ...standardColors.map((color) => colorCell(this, color)),
      ),
    ];
    const table = h('table', '').children(h('tbody', '').children(...rows));
    this.el.child(table);
    this.colorInput = h('input')
      .attr('placeholder', '支持自定义颜色代码')
      .attr('style', 'background-color:#fff;height:21px;line-height:21px;border:1px solid #ddd;text-align:center;width:100%;font-size:14px')
      .on('keydown', (event) => {
        if (event.keyCode === 13) this.change(event.target.value);
      })
      .on('input', (event) => {
        this.change(event.target.value);
      });
    this.el.child(h('div').child(this.colorInput));
  }

  initColor(color) {
    this.colorInput.val(color);
  }
}
