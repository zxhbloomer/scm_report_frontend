import { createElement as h } from './element.js';
import { translate } from '../core/i18n.js';
import { UPLOAD_PATH } from '../config/endpoints.js';
import Icon from './icon.js';
import AlignDropdown from './align-dropdown.js';
import BorderDropdown from './border-dropdown.js';
import ColorDropdown from './color-dropdown.js';
import FontSizeDropdown from './font-size-dropdown.js';
import FontNameDropdown from './font-name-dropdown.js';
import FormatDropdown from './format-dropdown.js';
import HelpDropdown from './help-dropdown.js';
import QrcodeDropdown from './qrcode-dropdown.js';
import ClearFormatDropdown from './clear-format-dropdown.js';
import {
  ToolbarDropdownButton, ToolbarToggleButton, ToolbarLimitedToggleButton, ToolbarCommandButton,
} from './toolbar-button.js';

export class BoldButton extends ToolbarToggleButton {
  constructor() { super('font-bold', 'Ctrl+B'); }
}
export class ItalicButton extends ToolbarToggleButton {
  constructor() { super('font-italic', 'Ctrl+I'); }
}
export class StrikeButton extends ToolbarToggleButton {
  constructor() { super('strike', 'Ctrl+U'); }
}
export class UnderlineButton extends ToolbarToggleButton {
  constructor() { super('underline', 'Ctrl+U'); }
}
export class PaintFormatButton extends ToolbarToggleButton {
  constructor() { super('paintformat'); }
  setState() {}
}
export class FreezeButton extends ToolbarToggleButton {
  constructor() { super('freeze'); }
}
export class MergeButton extends ToolbarToggleButton {
  constructor() { super('merge'); }
  setState(active, disabled) { this.el.active(active).disabled(disabled); }
}
export class CustomGroupButton extends ToolbarToggleButton {
  constructor() { super('customGroup'); }
}
export class DynamicMergeButton extends ToolbarToggleButton {
  constructor() { super('dynamicMerge'); }
}
export class TextWrapButton extends ToolbarToggleButton {
  constructor() { super('textwrap'); }
}

export class FindReplaceButton extends ToolbarCommandButton {
  constructor() { super('findReplace'); }
}
export class RedoButton extends ToolbarCommandButton {
  constructor() { super('redo', 'Ctrl+Y'); }
}
export class UndoButton extends ToolbarCommandButton {
  constructor() { super('undo', 'Ctrl+Z'); }
}

export class AlignButton extends ToolbarDropdownButton {
  constructor(value) { super('align', '', value); }
  dropdown() { return new AlignDropdown(['left', 'center', 'right'], this.value); }
}
export class VerticalAlignButton extends ToolbarDropdownButton {
  constructor(value) { super('valign', '', value); }
  dropdown() { return new AlignDropdown(['top', 'middle', 'bottom'], this.value); }
}
export class BorderButton extends ToolbarDropdownButton {
  constructor() { super('border'); }
  dropdown() { return new BorderDropdown(); }
}
export class FontColorButton extends ToolbarDropdownButton {
  constructor(value) { super('color', undefined, value); }
  dropdown() { return new ColorDropdown(this.tag, this.value, true); }
}
export class BackgroundColorButton extends ToolbarDropdownButton {
  constructor(value) { super('bgcolor', undefined, value); }
  dropdown() { return new ColorDropdown(this.tag, this.value, true); }
}
export class FontSizeButton extends ToolbarDropdownButton {
  constructor() { super('font-size'); }
  getValue(value) { return value.pt; }
  dropdown() { return new FontSizeDropdown(); }
}
export class FontNameButton extends ToolbarDropdownButton {
  constructor() { super('font-name'); }
  getValue(value) { return value.key; }
  dropdown() { return new FontNameDropdown(); }
}
export class FormatButton extends ToolbarDropdownButton {
  constructor() { super('format'); }
  getValue(value) { return value.key; }
  dropdown() { return new FormatDropdown(); }
  setStatus(active, label) {
    this.dd.setLabel(label);
    if (active) this.setState(active); else this.setState('normal');
  }
}
export class HelpButton extends ToolbarDropdownButton {
  constructor() { super('help'); }
  getValue(value) { return value.key; }
  dropdown() { return new HelpDropdown(); }
}
export class QrcodeButton extends ToolbarDropdownButton {
  constructor() { super('qrcode'); }
  getValue(value) { return value.key; }
  dropdown() { return new QrcodeDropdown(); }
}
export class ClearFormatButton extends ToolbarDropdownButton {
  constructor() { super('clearformat'); }
  getValue(value) { return value.key; }
  dropdown() { return new ClearFormatDropdown(); }
}
export class FillFormLayoutButton extends ToolbarDropdownButton {
  constructor(value) { super('fillFormLayout', '', value); }
  dropdown() { return new AlignDropdown(['horizontal', 'vertical'], this.value); }
}

export class SaveButton extends ToolbarLimitedToggleButton {
  constructor() { super('save', 'Ctrl+S'); }
  click() { this.change(this.tag); }
}
export class PrintSettingButton extends ToolbarLimitedToggleButton {
  constructor() { super('print-setting'); }
  click() { this.change(this.tag); }
}
export class ViewSettingButton extends ToolbarLimitedToggleButton {
  constructor() { super('view-setting'); }
  click() { this.change(this.tag); }
}
export class ChartButton extends ToolbarLimitedToggleButton {
  constructor() { super('chart', 'Ctrl+e'); }
  click() { this.change(this.tag); }
}
export class ViewButton extends ToolbarLimitedToggleButton {
  constructor() { super('view', 'Ctrl+M'); }
  click() { this.change(this.tag); }
}
export class CellExpandButton extends ToolbarLimitedToggleButton {
  constructor() { super('cell-exp'); }
  click() { this.change(this.tag); }
}
export class CellLineButton extends ToolbarLimitedToggleButton {
  constructor() { super('cell-line'); }
  click() { this.change(this.tag); }
}
export class CellBatchSetRizeButton extends ToolbarLimitedToggleButton {
  constructor() { super('cell-batch-set-rize'); }
  click() { this.change(this.tag); }
}

export class ImageButton extends ToolbarLimitedToggleButton {
  constructor() {
    super('img', 'Ctrl+I');
    this.img = h('input').attr('type', 'file').hide().on('change', (event) => this.onFileChange(event));
  }
  onFileChange(event) { this.change(this.tag, event.target.files[0]); }
  uploadFile(file) {
    const form = new FormData();
    form.append('file', file);
    form.append('fileName', file.name);
    form.append('biz', 'excel_online');
    const request = new XMLHttpRequest();
    request.open('POST', UPLOAD_PATH);
    request.send(form);
    request.onreadystatechange = () => {
      if (request.readyState === 4 && request.status === 200) {
        const message = JSON.parse(request.responseText);
        if (message.success) this.change(this.tag, message.message);
        else this.change('error', message.message);
      }
    };
  }
  click() { this.img.el.click(); }
}

export class UploadExcelButton extends ToolbarLimitedToggleButton {
  constructor() {
    super('uploadExcel', 'Ctrl+E');
    this.uploadExcel = h('input').attr('type', 'file').hide().on('change', (event) => this.onFileChange(event));
  }
  onFileChange(event) { this.change(this.tag, event.target.files[0]); }
  click() { this.uploadExcel.el.click(); }
}
