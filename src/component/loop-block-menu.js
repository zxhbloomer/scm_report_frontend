import { createElement as h } from './element.js';
import { unbindClickoutside, bindClickoutside } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { translate, deferredTranslation } from '../core/i18n.js';

const menuItems = [
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "loop-block"
    },
    {
        key: "loopTime",
        title: deferredTranslation("contextmenu.loopTime"),
        main: "loop-block"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "loop-block"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "zoned-edition"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "zoned-edition"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "dynamic-merge"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "dynamic-merge"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "custom-group"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "custom-group"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "fixed-head"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "fixed-head"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "fixed-tail"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "fixed-tail"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "hidden"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "hidden"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "hiddenRows"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "hiddenRows"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "hiddenCols"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "hiddenCols"
    },
    {
        key: "setting",
        title: deferredTranslation("contextmenu.setting"),
        main: "subTableOrCollection"
    },
    {
        key: "cancel",
        title: deferredTranslation("contextmenu.cancel"),
        main: "subTableOrCollection"
    },
    {
        key: "hidden",
        title: deferredTranslation("contextmenu.hidden"),
        main: "hide",
        attr: "hidden",
        label: "icon"
    },
    {
        key: "hiddenRows",
        title: deferredTranslation("contextmenu.hiddenRows"),
        main: "hide",
        attr: "hiddenRows",
        label: "icon"
    },
    {
        key: "hiddenCols",
        title: deferredTranslation("contextmenu.hiddenCols"),
        main: "hide",
        attr: "hiddenCols",
        label: "icon"
    },
    {
        key: "clearMerge",
        title: deferredTranslation("contextmenu.clearMerge"),
        main: "other"
    },
    {
        key: "validation",
        title: deferredTranslation("contextmenu.validation"),
        main: "other"
    }
]

function renderIconItem(t) {
  let r = h('div', `${cssPrefix}-item ${t.key} ${t.main}`).on('click', (event) => {
    if (event.target === r.el) { event.stopPropagation(); event.preventDefault(); } else this.hide();
  }).on('mouseover', (event) => {
    if (event.target === r.el && !event.target.classList.contains('disabled')) {
      if (event.target.querySelector('.three-menu')) {
        event.target.querySelector('.three-menu').style.display = 'block';
      } else {
        const o = h('div', 'three-menu').children(
          h('div', `${cssPrefix}-item setting `).on('click', () => this.itemClick('setting', t.key)).children(translate('contextmenu.setting')()),
          h('div', `${cssPrefix}-item cancel `).on('click', () => this.itemClick('cancel', t.key)).children(translate('contextmenu.cancel')()),
        );
        r.children(o); o.show();
      }
    }
  }).on('mouseleave', () => {
    const t = r.el.querySelector('.three-menu'); if (t) t.style.display = 'none';
  }).children(t.title(), h('span', `${cssPrefix}-icon right`));
  if (t.attr) r.attr('menu', t.attr);
  return r;
}

function renderMenuItem(t) {
  if (t.key === 'divider') return h('div', `${cssPrefix}-item divider`);
  const restricted = (t.main === 'loop-block' || t.main === 'zoned-edition') && x.spreadsheet.isLimitUse;
  return h('div', `${cssPrefix}-item ${t.main} ${restricted ? 'forbidden' : ''}`).on('click', () => {
    if (restricted) xs.sheet.custTip(decodeURIComponent('%E6%AD%A4%E5%8A%9F%E8%83%BD%EF%BC%8C%E9%9C%80%E8%A6%81%E5%8D%87%E7%BA%A7%E4%BC%81%E4%B8%9A%E7%89%88%E6%9C%AC%EF%BC%81'));
    else this.itemClick(t.key, t.main);
    this.hide();
  }).children(t.title());
}
function renderItem(t) { return t.label === 'icon' ? renderIconItem.call(this, t) : renderMenuItem.call(this, t); }
function createItems() { return menuItems.map((item) => renderItem.call(this, item)); }

export default class LoopBlockMenu {
  constructor(viewFn, isHide = false) {
    this.items = createItems.call(this);
    this.el = h('div', `${cssPrefix}-contextmenu sub-menu`).children(...this.items).hide().addClass('ty-container-scroll').on('mouseover', () => { this.el.show(); }).on('mouseleave', () => { this.el.hide(); });
    this.viewFn = viewFn;
    this.itemClick = function() {};
    this.isHide = isHide;
  }
  hide() { this.el.hide(); unbindClickoutside(this.el); }
  disabledMenuItem(t) {
    const disabledArr = t.disabledArr;
    for (let n = 0; n <= this.items.length; n++) {
      const item = this.items[n];
      if (item) {
        const name = item.attr('menu');
        if (name && disabledArr.indexOf(name) >= 0) item.addClass('disabled'); else item.removeClass('disabled');
      }
    }
  }
  setPosition(left, top, name) {
    if (!this.isHide) {
      this.el.addClass(name);
      for (const item of this.items) { if (item.hasClass(name)) item.show(); else item.hide(); }
      this.el.show().offset({ left, top }); bindClickoutside(this.el);
    }
  }
}