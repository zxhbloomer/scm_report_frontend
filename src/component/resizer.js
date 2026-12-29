import { createElement as h } from './element.js';
import { mouseMoveUp } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';

/**
 * Column/row drag handle.
 *
 * Restored from the production bundle against x-spreadsheet's Resizer.
 * Keep the JimuReport extensions: print-position handling, the width/height
 * tooltip, strict one-shot disabling and fillFormDesign page updates.
 */
export default class Resizer {
  constructor(vertical = false, minDistance) {
    this.moving = false;
    this.vertical = vertical;
    this.el = h('div', `${cssPrefix}-resizer ${vertical ? 'vertical' : 'horizontal'}`)
      .children(
        (this.hoverEl = h('div', `${cssPrefix}-resizer-hover`)
          .css('position', 'absolute')
          .css('top', '0')
          .css('left', '0')
          .on('mousedown.stop', (event) => this.mousedownHandler(event))),
        (this.lineEl = h('div', `${cssPrefix}-resizer-line`).hide())
      )
      .hide();
    this.resizerTip = vertical
      ? h('div', `${cssPrefix}-resizer-tip width-tip`).html('宽度：100像素').hide()
      : h('div', `${cssPrefix}-resizer-tip height-tip`).html('高度：25像素').hide();
    this.el.child(this.resizerTip);
    this.cRect = null;
    this.finishedFn = null;
    this.minDistance = minDistance;
    this.disabled = false;
  }

  // rect: { left, top, width, height, print? }; line: { width, height }
  show(rect, line) {
    const { moving, vertical, hoverEl, lineEl, el } = this;
    if (moving) return;
    this.cRect = rect;
    const { left, top, width, height } = rect;
    el.offset({
      left: vertical ? left + width - 5 : left,
      top: vertical ? top : top + height - 5,
    }).show();
    hoverEl.offset({
      width: vertical ? 5 : width,
      height: vertical ? height : 5,
      top: 0,
      left: 0,
    });
    hoverEl.removeClass('print-line');
    lineEl.offset({
      width: vertical ? 0 : line.width,
      height: vertical ? line.height : 0,
    });
  }

  printShow(rect, line) {
    // Printing uses a separate non-interactive layer in JimuReport.
  }

  hide() {
    this.el.offset({ left: 0, top: 0 }).hide();
  }

  mousedownHandler(event) {
    if (this.disabled === true) return;

    let previousEvent = event;
    const { el, lineEl, cRect: rect, vertical, minDistance } = this;
    let currentSize = vertical ? rect.width : rect.height;
    lineEl.show();
    this.toggleWidthTip(true, currentSize);
    mouseMoveUp(
      window,
      (moveEvent) => {
        this.moving = true;
        if (previousEvent !== null && moveEvent.buttons === 1) {
          if (vertical) {
            currentSize += moveEvent.movementX;
            this.changeWidthTipText(currentSize);
            if (rect.print === true) {
              el.css('left', `${Number(rect.left) + parseInt(currentSize)}px`);
            } else if (currentSize > minDistance) {
              el.css('left', `${rect.left + currentSize}px`);
            }
          } else {
            currentSize += moveEvent.movementY;
            this.changeHeightTipText(currentSize);
            if (rect.print === true) {
              el.css('top', `${Number(rect.top) + parseInt(currentSize)}px`);
            } else if (currentSize > minDistance) {
              el.css('top', `${rect.top + currentSize}px`);
            }
          }
          previousEvent = moveEvent;
        }
      },
      () => {
        previousEvent = null;
        lineEl.hide();
        this.toggleWidthTip(false);
        this.moving = false;
        this.hide();
        if (this.finishedFn) {
          if (rect.print !== true && currentSize < minDistance) {
            currentSize = minDistance;
          }
          this.finishedFn(rect, currentSize);
          xs.sheet.fillFormDesign?.setPageJson(xs.data.rows.getData());
        }
      }
    );
  }

  toggleWidthTip(show, size) {
    if (show == 1) {
      this.resizerTip.show();
      if (this.vertical) this.changeWidthTipText(size);
      else this.changeHeightTipText(size);
    } else {
      this.resizerTip.hide();
    }
  }

  changeWidthTipText(width) {
    if (width < 0) width = 0;
    this.resizerTip.html(`宽度：${width}像素`);
  }

  changeHeightTipText(height) {
    if (height < 0) height = 0;
    this.resizerTip.html(`高度：${height}像素`);
  }

  changeDisabled() {
    this.disabled = true;
  }
}
