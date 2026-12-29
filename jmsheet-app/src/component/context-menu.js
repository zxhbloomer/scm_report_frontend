import { createElement as h } from './element.js';
import { bindClickoutside, unbindClickoutside } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { deferredTranslation } from '../core/i18n.js';

function title(key) { return deferredTranslation(key); }

// Right-click menu configuration restored from module-317's Ke declaration.
export const menuItems = [
  { key: 'copy', title: title('contextmenu.copy'), label: 'Ctrl+C', category: 'top' },
  { key: 'paste', title: title('contextmenu.paste'), label: 'Ctrl+V', category: 'top' },
  { key: 'cut', title: title('contextmenu.cut'), label: 'Ctrl+X', category: 'top' },
  { key: 'paste-format', title: title('contextmenu.pasteFormat'), label: 'Ctrl+Alt+V', category: 'top' },
  { key: 'paste-value', title: title('contextmenu.pasteValue'), label: 'Ctrl+Shift+V', category: 'top' },
  { key: 'divider' },
  { key: 'delete-row', title: title('contextmenu.deleteRow'), attr: 'delete-row' },
  { key: 'delete-column', title: title('contextmenu.deleteColumn'), attr: 'delete-col' },
  { key: 'insert-row', title: title('contextmenu.insertRow'), label: 'input' },
  { key: 'insert-column', title: title('contextmenu.insertColumn'), label: 'input' },
  { key: 'divider' },
  { key: 'subTableOrCollection', title: title('contextmenu.subTableOrCollection'), label: 'icon' },
  { key: 'divider' },
  { key: 'fixed-head', title: title('contextmenu.fixedHead'), label: 'icon' },
  { key: 'fixed-tail', title: title('contextmenu.fixedTail'), label: 'icon' },
  { key: 'divider' },
  { key: 'dynamic-merge', title: title('contextmenu.dynamicMerge'), label: 'icon' },
  { key: 'custom-group', title: title('contextmenu.customGroup'), label: 'icon' },
  { key: 'loop-block', title: title('contextmenu.loopBlock'), label: 'icon' },
  { key: 'zoned-edition', title: title('contextmenu.zonedEdition'), label: 'icon' },
  { key: 'divider' },
  { key: 'export-config', title: title('contextmenu.exportConfig') },
  { key: 'hide', title: title('contextmenu.hide'), label: 'icon' },
  { key: 'other', title: title('contextmenu.other'), label: 'icon' },
];

function renderIconItem(item) {
  const el = h('div', `${cssPrefix}-item ${item.key}`)
    .on('mouseover', (event) => {
      this.itemClick(item.key, this.getSubMenuPosition(el, item.key, event));
    })
    .on('mouseleave', () => {
      this.itemClick(item.key, false);
    });
  const titleArea = h('div', 'titleArea');
  titleArea.el.innerHTML = `<svg class="svgIcon" aria-hidden="true"><use xlink:href="#sheet-svg-icon-rightMenu-${item.key}" /></svg><span>${item.title()}</span>`;
  el.children(titleArea, h('span', `${cssPrefix}-icon right`));
  if (item.attr) el.attr('menu', item.attr);
  return el;
}

function renderInputItem(item) {
  let unit = '';
  let dimension = '';
  if (item.key === 'insert-row') { unit = '行'; dimension = 'row'; }
  else if (item.key === 'insert-column') { unit = '列'; dimension = 'col'; }
  const input = h('input').attr('name', item.key).addClass('jm-menu-item-input').val(1)
    .on('input', (event) => {
      this.insertInputValue[dimension] = event.target.value;
      event.target.focus();
    })
    .on('click', (event) => { event.stopPropagation(); });
  const itemEl = h('div', `${cssPrefix}-item`).css('line-height', '22px').on('click', () => {
    if (this.insertInputValue[dimension]) {
      this.itemClick(item.key, parseInt(this.insertInputValue[dimension]));
      this.hide();
    } else {
      this.itemClick('error', `请填入${unit}值`);
    }
  });
  const titleArea = h('div', 'titleArea');
  titleArea.el.innerHTML = `<svg class="svgIcon" aria-hidden="true"><use xlink:href="#sheet-svg-icon-rightMenu-${item.key}" /></svg><span>${item.title()}</span>`;
  itemEl.children(titleArea, h('div').css('float', 'right').child(input)
    .child(h('span').css('display', 'inline-block').css('vertical-align', 'middle').html(unit)));
  if (item.attr) itemEl.attr('menu', item.attr);
  return itemEl;
}

function renderTextItem(item) {
  const el = h('div', `${cssPrefix}-item ${item.key}`).on('click', () => {
    this.itemClick(item.key);
    this.hide();
  });
  if (item.category === 'top') {
    el.children(h('div', 'icon')).attr('title', item.title());
  } else {
    const titleArea = h('div', 'titleArea');
    titleArea.el.innerHTML = `<svg class="svgIcon" aria-hidden="true"><use xlink:href="#sheet-svg-icon-rightMenu-${item.key}" /></svg><span>${item.title()}</span>`;
    el.children(titleArea, h('div', 'label').child(item.label || ''));
  }
  if (item.attr) el.attr('menu', item.attr);
  return el;
}

function renderMenuItem(item) {
  if (item.key === 'divider') return h('div', `${cssPrefix}-item divider`);
  if (item.label === 'icon') return renderIconItem.call(this, item);
  if (item.label === 'input') return renderInputItem.call(this, item);
  return renderTextItem.call(this, item);
}

export default class ContextMenu {
  constructor(viewFn, isHide = false) {
    this.insertInputValue = { row: 1, col: 1 };
    this.childrenList = menuItems.map((item) => renderMenuItem.call(this, item));
    this.el = h('div', `${cssPrefix}-contextmenu`);
    const topArea = h('div', 'contextmenu-topArea');
    const contentArea = h('div', 'contextmenu-contentArea');
    topArea.children(...this.childrenList.slice(0, 5));
    contentArea.children(...this.childrenList.slice(5));
    this.el.children(topArea, contentArea);
    this.el.hide().addClass('ty-container-scroll');
    this.viewFn = viewFn;
    this.itemClick = () => {};
    this.isHide = isHide;
  }

  disabledMenuItem({ disabledArr }) {
    for (let index = 0; index <= this.childrenList.length; index += 1) {
      const item = this.childrenList[index];
      if (item) {
        const menu = item.attr('menu');
        if (menu && disabledArr.includes(menu)) item.addClass('disabled');
        else item.removeClass('disabled');
      }
    }
  }

  rest() {
    console.trace();
    const el = this.el.el;
    el.scrollTop = 0;
    if (xs.data.isSubmitForm == 0) {
      const item = el.querySelector('.subTableOrCollection');
      const next = item.nextElementSibling;
      item.style.display = 'none';
      if (next.classList.contains('divider')) next.style.display = 'none';
    }
  }

  hide() {
    this.el.hide();
    unbindClickoutside(this.el);
  }

  getItemIndex() {
    // The bundled method evaluated findIndex but discarded its result.
    menuItems.findIndex((item) => item.key === 'divider' && item.category !== 'top');
  }

  getSubMenuPosition(el, key, event) {
    const offset = this.el.offset();
    let top = this.el.scroll().top;
    const submenuKeys = [
      'loop-block', 'zoned-edition', 'dynamic-merge', 'custom-group',
      'fixed-head', 'fixed-tail', 'hide', 'other', 'subTableOrCollection',
    ];
    if (submenuKeys.includes(key)) top = offset.top + el.el.offsetTop - top;
    return { top, left: offset.left + 200 - 8 };
  }

  setPosition(left, top) {
    if (!this.isHide) {
      const el = this.el;
      const width = el.show().offset().width;
      const view = this.viewFn();
      let topOffset = top + 5;
      let leftOffset = left;
      const maxHeight = 400;
      if (topOffset + maxHeight > view.height) {
        topOffset -= maxHeight;
        if (topOffset < 25) {
          this.el.css('height', `${maxHeight + topOffset - 25 - 5}px`);
          topOffset = 25;
        }
      }
      if (topOffset !== 25) this.el.css('height', `${maxHeight}px`);
      if (view.width - left <= width) leftOffset -= width;
      el.offset({ left: leftOffset, top: topOffset });
      bindClickoutside(el);
      this.rest();
    }
  }
}
