import { createElement as h } from './element.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { CellRange } from '../core/cell-range.js';

let selectorZIndex = 10;

export class Selector {
  constructor() {
    this.cornerEl = h('div', `${cssPrefix}-selector-corner`);
    this.areaEl = h('div', `${cssPrefix}-selector-area`).child(this.cornerEl).hide();
    this.clipboardEl = h('div', `${cssPrefix}-selector-clipboard`).hide();
    this.autofillEl = h('div', `${cssPrefix}-selector-autofill`).hide();
    this.el = h('div', `${cssPrefix}-selector`)
      .css('z-index', `${selectorZIndex}`)
      .children(this.areaEl, this.clipboardEl, this.autofillEl)
      .hide();
    selectorZIndex += 1;
  }

  setOffset(offset) {
    this.el.offset(offset).show();
    return this;
  }

  hide() {
    this.el.hide();
    return this;
  }

  setAreaOffset({ left, top, width, height }) {
    this.areaEl.offset({
      width: width + 0.8,
      height: height + 0.8,
      left: left - 0.8,
      top: top - 0.8,
    }).show();
  }

  setClipboardOffset({ left, top, width, height }) {
    this.clipboardEl.offset({ left, top, width, height });
  }

  showAutofill({ left, top, width, height }) {
    this.autofillEl.offset({
      width: width - 3,
      height: height - 3,
      left,
      top,
    }).show();
  }

  hideAutofill() { this.autofillEl.hide(); }
  showClipboard() { this.clipboardEl.show(); }
  hideClipboard() { this.clipboardEl.hide(); }
}

// Clip a selection rectangle against the frozen top/left panes.
function bottomRightArea(selectors, rect) {
  const { data } = selectors;
  const frozenWidth = data.freezeTotalWidth();
  const frozenHeight = data.freezeTotalHeight();
  let left = rect.left - frozenWidth;
  let top = rect.top - frozenHeight;
  if (frozenWidth > rect.l) left -= rect.scroll.x;
  if (frozenHeight > rect.t) top -= rect.scroll.y;
  return { left, top, width: rect.width, height: rect.height };
}

function topArea(selectors, rect) {
  const { data } = selectors;
  const frozenWidth = data.freezeTotalWidth();
  let left = rect.left - frozenWidth;
  if (frozenWidth > rect.l) left -= rect.scroll.x;
  return { left, top: rect.t, width: rect.width, height: rect.height };
}

function leftArea(selectors, rect) {
  const { data } = selectors;
  const frozenHeight = data.freezeTotalHeight();
  let top = rect.top - frozenHeight;
  if (frozenHeight > rect.t) top -= rect.scroll.y;
  return { left: rect.l, top, width: rect.width, height: rect.height };
}

function resetArea(selectors, rect) {
  selectors.br.setAreaOffset(bottomRightArea(selectors, rect));
  selectors.tl.setAreaOffset(rect);
  selectors.t.setAreaOffset(topArea(selectors, rect));
  selectors.l.setAreaOffset(leftArea(selectors, rect));
}

function resetClipboardAreas(selectors, rect) {
  selectors.br.setClipboardOffset(bottomRightArea(selectors, rect));
  selectors.tl.setClipboardOffset(rect);
  selectors.t.setClipboardOffset(topArea(selectors, rect));
  selectors.l.setClipboardOffset(leftArea(selectors, rect));
}

export default class Selectors {
  constructor(data) {
    this.data = data;
    this.br = new Selector();
    this.t = new Selector();
    this.l = new Selector();
    this.tl = new Selector();
    this.br.el.show();
    this.offset = null;
    this.areaOffset = null;
    this.indexes = null;
    this.range = null;
    this.arange = null;
    this.el = h('div', `${cssPrefix}-selectors`)
      .children(this.tl.el, this.t.el, this.l.el, this.br.el)
      .hide();
    this.lastri = -1;
    this.lastci = -1;
    selectorZIndex += 1;
    this.cellRect = { top: 25, left: 60, ci: 0, ri: 0 };
  }

  setCellRect(rect) { this.cellRect = rect; }
  hide() { this.el.hide(); }

  resetOffset() {
    const { data, tl, t, l, br } = this;
    const frozenHeight = data.freezeTotalHeight();
    const frozenWidth = data.freezeTotalWidth();
    if (frozenHeight > 0 || frozenWidth > 0) {
      tl.setOffset({ width: frozenWidth, height: frozenHeight });
      t.setOffset({ left: frozenWidth, height: frozenHeight });
      l.setOffset({ top: frozenHeight, width: frozenWidth });
      br.setOffset({ left: frozenWidth, top: frozenHeight });
    } else {
      tl.hide();
      t.hide();
      l.hide();
      br.setOffset({ left: 0, top: 0 });
    }
  }

  resetAreaOffset() {
    resetArea(this, this.data.getSelectedRect());
    resetClipboardAreas(this, this.data.getClipboardRect());
    this.resetOffset();
  }

  resetBRTAreaOffset() {
    const rect = this.data.getSelectedRect();
    const clipboardRect = this.data.getClipboardRect();
    this.br.setAreaOffset(bottomRightArea(this, rect));
    this.t.setAreaOffset(topArea(this, rect));
    resetClipboardAreas(this, clipboardRect);
    this.resetOffset();
  }

  resetBRLAreaOffset() {
    const rect = this.data.getSelectedRect();
    const clipboardRect = this.data.getClipboardRect();
    this.br.setAreaOffset(bottomRightArea(this, rect));
    this.l.setAreaOffset(leftArea(this, rect));
    resetClipboardAreas(this, clipboardRect);
    this.resetOffset();
  }

  set(ri, ci, setIndexes = true) {
    const { data } = this;
    const range = data.calSelectedRangeByStart(ri, ci);
    const { sri, sci } = range;
    if (setIndexes) {
      const selectedRi = ri < 0 ? 0 : ri;
      const selectedCi = ci < 0 ? 0 : ci;
      data.selector.setIndexes(selectedRi, selectedCi);
      this.indexes = [selectedRi, selectedCi];
    }
    this.moveIndexes = [sri, sci];
    this.range = range;
    this.resetAreaOffset();
    if (!(data.isSubmitForm && data.settings.readOnly)) this.el.show();
  }

  setForReadonly(ri, ci) {
    const { data } = this;
    data.calSelectedRangeByStart(ri, ci);
    const selectedRi = ri < 0 ? 0 : ri;
    const selectedCi = ci < 0 ? 0 : ci;
    data.selector.setIndexes(selectedRi, selectedCi);
    this.indexes = [selectedRi, selectedCi];
  }

  setEnd(ri, ci, setEnd = true) {
    const { data, lastri, lastci } = this;
    if (setEnd) {
      if (ri === lastri && ci === lastci) return;
      this.lastri = ri;
      this.lastci = ci;
    }
    this.range = data.calSelectedRangeByEnd(ri, ci);
    resetArea(this, data.getSelectedRect());
  }

  reset() {
    const { eri, eci } = this.data.selector.range;
    this.setEnd(eri, eci);
  }

  showAutofill(ri, ci) {
    if (ri === -1 && ci === -1) return;
    const { sri, sci, eri, eci } = this.range;
    if (sci - ci > 0) this.arange = new CellRange(sri, ci, eri, sci - 1);
    else if (sri - ri > 0) this.arange = new CellRange(ri, sci, sri - 1, eci);
    else if (eci - ci < 0) this.arange = new CellRange(sri, eci + 1, eri, ci);
    else if (eri - ri < 0) this.arange = new CellRange(eri + 1, sci, ri, eci);
    else {
      this.arange = null;
      return;
    }
    const rect = this.data.getRect(this.arange);
    rect.width += 2;
    rect.height += 2;
    this.br.showAutofill(bottomRightArea(this, rect));
    this.l.showAutofill(leftArea(this, rect));
    this.t.showAutofill(topArea(this, rect));
    this.tl.showAutofill(rect);
  }

  hideAutofill() {
    for (const name of ['br', 'l', 't', 'tl']) this[name].hideAutofill();
  }

  showClipboard() {
    resetClipboardAreas(this, this.data.getClipboardRect());
    for (const name of ['br', 'l', 't', 'tl']) this[name].showClipboard();
  }

  hideClipboard() {
    for (const name of ['br', 'l', 't', 'tl']) this[name].hideClipboard();
  }
}
