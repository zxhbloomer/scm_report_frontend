/**
 * @file 工作表轻提示。
 * 还原旧 module-317 中的提示框构建、关闭和解耦的定位逻辑。
 */
import { createElement } from './element.js';
import Icon from './icon.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

/**
 * 在页面中显示带标题和内容的模态轻提示，并居中偏上放置。
 * @param {string} title 提示标题文本。
 * @param {string} content 提示正文，沿用旧实现按 HTML 写入。
 * @returns {void}
 */
export function showSheetToast(title, content) {
  const toast = createElement('div', `${cssPrefix}-toast`);
  const dimmer = createElement('div', `${cssPrefix}-dimmer active`);
  const closeButton = new Icon('close').on('click.stop', () => {
    document.body.removeChild(toast.el);
    document.body.removeChild(dimmer.el);
  });
  toast.children(createElement('div', `${cssPrefix}-toast-header`).children(closeButton, title),
    createElement('div', `${cssPrefix}-toast-content`).html(content));
  document.body.appendChild(toast.el);
  document.body.appendChild(dimmer.el);
  const box = toast.box();
  const documentElement = document.documentElement;
  const viewportHeight = documentElement.clientHeight;
  const viewportWidth = documentElement.clientWidth;
  toast.offset({
    left: (viewportWidth - box.width) / 2,
    top: (viewportHeight - box.height) / 3,
  });
}

export default showSheetToast;
