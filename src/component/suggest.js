import { createElement as h } from './element.js';
import { bindClickoutside, unbindClickoutside } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

function prevItem(event) {
  event.preventDefault();
  event.stopPropagation();
  const items = this.filterItems;
  if (items.length <= 0) return;
  if (this.itemIndex >= 0) items[this.itemIndex].toggle();
  this.itemIndex -= 1;
  if (this.itemIndex < 0) this.itemIndex = items.length - 1;
  items[this.itemIndex].toggle();
  scrollToItem.call(this);
}

function nextItem(event) {
  event.stopPropagation();
  const items = this.filterItems;
  if (items.length <= 0) return;
  if (this.itemIndex >= 0) items[this.itemIndex].toggle();
  this.itemIndex += 1;
  if (this.itemIndex > items.length - 1) this.itemIndex = 0;
  items[this.itemIndex].toggle();
  scrollToItem.call(this);
}

function scrollToItem() {
  const index = this.itemIndex;
  const items = this.filterItems;
  const top = this.el.el.scrollTop;
  const bottom = top + this.el.el.offsetHeight;
  const item = items[index].el;
  if (!(item.offsetTop + item.offsetHeight <= bottom && item.offsetTop >= top)) {
    this.el.el.scrollTop = item.offsetTop;
  }
}

function selectItem(event) {
  event.preventDefault();
  const items = this.filterItems;
  if (items.length <= 0) return;
  event.stopPropagation();
  if (this.itemIndex < 0) this.itemIndex = 0;
  items[this.itemIndex].el.click();
  this.hide();
}

function keydown(event) {
  if (event.ctrlKey) event.stopPropagation();
  switch (event.keyCode) {
    case 37:
    case 39:
    default:
      event.stopPropagation();
      break;
    case 38:
      prevItem.call(this, event);
      break;
    case 40:
      nextItem.call(this, event);
      break;
    case 13:
    case 9:
      selectItem.call(this, event);
  }
}

export default class Suggest {
  constructor(items, itemClick, width = '200px') {
    this.filterItems = [];
    this.items = items;
    this.el = h('div', `${cssPrefix}-suggest`).css('width', width).hide().on('mousewheel.stop', () => {});
    this.itemClick = itemClick;
    this.itemIndex = -1;
  }

  setOffset(offset) {
    this.el.cssRemoveKeys('top', 'bottom').offset(offset);
  }

  hide() {
    this.filterItems = [];
    this.itemIndex = -1;
    this.el.hide();
    unbindClickoutside(this.el.parent());
  }

  setItems(items) {
    this.items = items;
  }

  search(text) {
    let items = this.items;
    if (!/^\s*$/.test(text)) {
      items = items.filter((item) => (item.key || item).startsWith(text.toUpperCase()));
    }
    if (items.length === 0) {
      this.hide();
      return;
    }
    items = items.map((item) => {
      let key = item.key;
      let title = item.title;
      if (title) {
        if (typeof title === 'function') {
          title = key
            ? `<p title='${title()} ${key}'><span>${title()}</span><span>${key}</span></p>`
            : title();
        }
      } else {
        title = item;
      }
      const el = h('div', `${cssPrefix}-item`).on('click.stop', () => {
        this.itemClick(item);
        this.hide();
      });
      if (key) el.el.innerHTML = title;
      else el.child(title);
      if (item.label) el.child(h('div', 'label').html(item.label));
      return el;
    });
    this.filterItems = items;
    if (!(items.length <= 0)) {
      const root = this.el;
      root.html('').children(...items).show();
      bindClickoutside(root.parent(), () => this.hide());
    }
  }

  bindInputEvents(input) {
    input.on('keydown', (event) => keydown.call(this, event));
  }
}
