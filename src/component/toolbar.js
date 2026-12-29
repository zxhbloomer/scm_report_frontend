import { createElement as h } from './element.js';
import { bind } from './event.js';
import { JM_SHEET_ID as cssPrefix } from '../config/endpoints.js';
import { baseFonts } from '../core/font.js';
import { paperSizes } from '../config/print.js';
import TextEditor from './text-editor.js';
import {
  SaveButton, RedoButton, UndoButton, ViewButton, PaintFormatButton, ClearFormatButton,
  FontNameButton, FontSizeButton, BorderButton, BoldButton, ItalicButton, UnderlineButton,
  StrikeButton, FontColorButton, BackgroundColorButton, AlignButton, TextWrapButton,
  VerticalAlignButton, MergeButton, FormatButton, FreezeButton, CellExpandButton,
  CellLineButton, ChartButton, FillFormLayoutButton, ImageButton, QrcodeButton,
  UploadExcelButton, PrintSettingButton, FindReplaceButton, ViewSettingButton,
  CellBatchSetRizeButton, HelpButton, CustomGroupButton, DynamicMergeButton,
} from './toolbar-controls.js';

export default class Toolbar {
  constructor(data, widthFn, isHide = false) {
    this.data = data;
    this.change = function() {};
    this.widthFn = widthFn;
    this.isHide = isHide;
    const style = data.defaultStyle();
    this.items = [
      [[this.saveEl = new SaveButton(), this.redoEl = new RedoButton(), this.undoEl = new UndoButton()],
       [this.InsertViewEl = new ViewButton(), this.paintformatEl = new PaintFormatButton(), this.ClearEl = new ClearFormatButton()]],
      [[this.fontEl = new FontNameButton(), this.fontSizeEl = new FontSizeButton(), this.borderEl = new BorderButton()],
       [this.boldEl = new BoldButton(), this.italicEl = new ItalicButton(), this.underlineEl = new UnderlineButton(), this.strikeEl = new StrikeButton(),
        this.textColorEl = new FontColorButton(style.color), this.fillColorEl = new BackgroundColorButton(style.bgcolor)]],
      [[this.alignEl = new AlignButton(style.align), this.textwrapEl = new TextWrapButton()],
       [this.valignEl = new VerticalAlignButton(style.valign), this.mergeEl = new MergeButton()]],
      [[this.formatEl = new FormatButton()], []],
      [[this.freezeEl = new FreezeButton(), this.CellExp = new CellExpandButton(), this.CellLine = new CellLineButton(),
        this.InsertChartEl = new ChartButton(), this.fillFormLayoutEl = new FillFormLayoutButton(data.fillFormInfo.layout.direction),
        this.InsertImgEl = new ImageButton(), this.Qrcode = new QrcodeButton(), this.UploadExcelEl = new UploadExcelButton(),
        this.PrintSettingEl = new PrintSettingButton()],
       [this.FindReplaceEl = new FindReplaceButton(), this.viewSettingEl = new ViewSettingButton(),
        this.cellBatchSetRize = new CellBatchSetRizeButton(), this.HelpEl = new HelpButton()]],
      [[this.CustomGroupEl = new CustomGroupButton()], [this.DynamicMergeEl = new DynamicMergeButton()]],
    ];
    this.el = h('div', `${cssPrefix}-toolbar`);
    this.btns = h('div', `${cssPrefix}-toolbar-content`);
    const areas = [];
    for (let index = 0; index < this.items.length; index += 1) {
      const group = this.items[index];
      const ul = h('ul', `toolbar-area toolbar-area${index + 1}`);
      const buttons = [...(group[0] ?? []), ...(group[1] ?? [])];
      const children = [];
      for (const button of buttons) {
        button.change = (...args) => this.change(...args);
        children.push(h('li', 'item').child(button.el));
      }
      ul.children(...children);
      areas.push(ul);
    }
    this.btns.children(...areas);
    this.el.children(this.btns, h('div', 'textEditor-root'));
    setTimeout(() => {
      const vm = new Vue({ render: (createElement) => createElement(TextEditor) }).$mount('.textEditor-root');
      xs.sheet.vmTextEditor = vm.$children[0];
    }, 0);
    if (isHide) {
      this.el.hide();
    } else {
      this.reset();
      setTimeout(() => {}, 0);
      bind(window, 'resize', function() {});
    }
  }

  paintformatActive() { return this.paintformatEl.active(); }
  paintformatToggle() { this.paintformatEl.toggle(); }
  trigger(name) { this[`${name}El`].click(); }
  showFirstPrintSize() {
    this.data;
    const first = paperSizes[0];
    first.key; first.w; first.h;
  }
  setCellStyleFormatStatus(cell, style) {
    const format = cell && cell.display ? cell.display : style && style.format;
    this.formatEl.setStatus(format, cell && cell.text);
  }
  reset() {
    if (this.isHide) return;
    try {
      if (this.data.isSubmitForm) {
        this.viewSettingEl;
        this.InsertChartEl.el.el.parentNode.style.display = 'none';
      }
      if (this.data.isSubmitForm == 0) {
        this.fillFormLayoutEl.el.el.parentNode.style.display = 'none';
      } else {
        const el = this.fillFormLayoutEl.el.el;
        el.parentNode.style.display = 'inline-block';
        el.parentNode.parentNode.style.width = '249px';
      }
    } catch (error) {}
    const data = this.data;
    const style = data.getSelectedCellStyle();
    const cell = data.getSelectedCell();
    this.undoEl.setState(!data.canUndo());
    this.PrintSettingEl.setState(false);
    this.viewSettingEl.setState(false);
    this.saveEl.setState(false);
    this.setCellStyleFormatStatus(cell, style);
    this.redoEl.setState(!data.canRedo());
    this.mergeEl.setState(data.canUnmerge(), !data.selector.multiple());
    const font = style.font;
    let fontName = font.name;
    const selectedFont = baseFonts.find((item) => item.key === fontName);
    if (selectedFont) fontName = selectedFont.title;
    this.fontEl.setState(fontName);
    this.fontSizeEl.setState(font.size);
    this.boldEl.setState(font.bold);
    this.italicEl.setState(font.italic);
    this.underlineEl.setState(style.underline);
    this.strikeEl.setState(style.strike);
    this.alignEl.setState(style.align);
    this.valignEl.setState(style.valign);
    this.textwrapEl.setState(style.textwrap);
    this.freezeEl.setState(data.freezeIsActive());
    this.fillFormLayoutEl.setState(data.fillFormInfo.layout.direction);
    this.DynamicMergeEl.setState(false);
    this.CustomGroupEl.setState(false);
    if (cell) {
      if (cell.format) this.formatEl.setState(cell.format);
      if (cell?.dynamicMerge == 1) this.DynamicMergeEl.setState(true);
      if (typeof cell.text === 'string' && /^#{[^.]+\.customGroup\(.+\)}$/.test(cell.text)) this.CustomGroupEl.setState(true);
    }
  }
}
