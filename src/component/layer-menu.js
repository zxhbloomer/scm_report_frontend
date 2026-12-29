import { createElement as h } from './element.js';
import { bindClickoutside, unbindClickoutside } from './event.js';

/** 积木层右键菜单的默认命令；分隔项使用 key: 'divider'。 */
const defaultItems = [
  { key: 'del', title: '删除' },
  { key: 'divider' },
  { key: 'fixed', title: '固定' },
  { key: 'divider' },
  { key: 'updateImage', title: '重新上传图片' },
  { key: 'divider' },
  { key: 'backend', title: '设为套打图片' },
];

/**
 * 积木层的浮动上下文菜单。
 * 菜单只负责构建条目、展示位置及关闭；命令由调用方通过 `itemClick(key)` 接收。
 */
export default class LayerMenu {
  /**
   * 创建并隐藏菜单。
   * @param {Array<{key: string, title?: string}>} items 菜单项；缺省沿用积木层默认命令。
   */
  constructor(items) {
    this.items = items || defaultItems;
    this.el = h('div', 'ty-layer-menu').children(...this.items.map((item) => {
      if (item.key === 'divider') return h('div', 'menu-item divider');
      return h('div', 'menu-item').html(item.title).on('click.stop', () => {
        this.itemClick(item.key);
        this.hide();
      });
    })).hide();
    /** @type {(key: string) => void} 调用方注入的命令回调。 */
    this.itemClick = () => {};
  }

  /** 隐藏菜单并解除点击外部的监听。 */
  hide() {
    this.el.hide();
    unbindClickoutside(this.el);
  }

  /**
   * 在指定坐标处显示菜单，并监听外部点击。
   * @param {number} top 页面纵坐标，菜单向下偏移 10px。
   * @param {number} left 页面横坐标，菜单向右偏移 10px。
   */
  setPosition(top, left) {
    // 保留旧实现的可见性守卫；isHide 没有初始化，仅在调用方主动赋值时生效。
    if (!this.isHide) {
      this.el.show();
      this.el.offset({ left: left + 10, top: top + 10 });
      bindClickoutside(this.el);
    }
  }
}