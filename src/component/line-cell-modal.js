import { createElement as h } from './element.js';
import FormModal from './form-modal.js';

export default class LineCellModal extends FormModal {
  constructor() {
    super('单元格斜线配置', '400px', '250px');
    this.cellText = '';
    this.lineStart = '';
    this.modalDiv.css('top', '10%');
    const title = h('div').html('斜线文字以|分隔，如：学生|学科').css('margin', '0 0 2px 2px');
    const input = h('input', 'ty-input').css('margin', 0).on('change', (event) => { this.cellText = event.target.value; });
    this.cellTextInput = input;
    const leftTop = h('input').attr('type', 'radio').attr('id', `jm-line-cell-${'lefttop'}`).attr('name', 'jm-cell-line-start').val('lefttop').on('change', (event) => { this.switchRadio(event.target.value); });
    const leftBottom = h('input').attr('type', 'radio').attr('id', `jm-line-cell-${'leftbottom'}`).attr('name', 'jm-cell-line-start').val('leftbottom').on('change', (event) => { this.switchRadio(event.target.value); });
    const radios = h('div').css('margin', '5px 0 0 2px').children(
      h('div', 'ty-radio').children(leftTop, h('label').css('display', 'inline-block').html('从左上角作为起点划线').attr('for', `jm-line-cell-lefttop`)),
      h('div', 'ty-radio').css('marginLeft', '25px').children(leftBottom, h('label').css('display', 'inline-block').html('从左下角作为起点划线').attr('for', `jm-line-cell-leftbottom`)),
    );
    this.formParent.children(title, h('div').child(input), radios);
    this.cellTextSetting = function() {};
    this.ok = () => {
      const value = this.cellTextInput.val();
      if (!value.length) vm.$Message.warning({ content: '内容不能为空' });
      else if (value.indexOf('|') < 0) vm.$Message.warning({ content: '内容必须以|分割' });
      else if (value.split('|').length <= 3) { this.cellTextSetting(value, this.lineStart); this.close(); }
      else vm.$Message.warning({ content: '仅支持2或3个维度~' });
    };
  }
  close() { super.close(); }
  openModal(text, lineStart) {
    this.show();
    text = text || '';
    this.cellTextInput.val(text);
    if (lineStart) {
      this.lineStart = lineStart;
      document.getElementById(`jm-line-cell-${lineStart}`).setAttribute('checked', 'checked');
    } else {
      const start = 'lefttop';
      this.lineStart = start;
      document.getElementById(`jm-line-cell-${start}`).setAttribute('checked', 'checked');
    }
  }
  switchRadio(value) { this.lineStart = value; }
}
