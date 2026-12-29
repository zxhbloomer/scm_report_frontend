import { createElement as h } from './element.js';
import FormModal from './form-modal.js';

export default class ChartConfigDialog extends FormModal {
  constructor() {
    super('图表配置');
    this.formUrl = 'http://localhost:8088/jeecg-boot/jmreport/mockPieData';
    const input = h('input', 'ty-input').css('margin', 0).attr('placeholder', '请在此输入数据请求地址').val(this.formUrl).on('change', (event) => { this.formUrl = event.target.value; });
    this.urlInput = input;
    const title = h('div', 'json-edit-title').css('width', '100%').css('margin', '10px 0 2px 0').html('请在下方配置图表JSON:');
    const area = h('div').css('height', 'calc(100% - 60px)').css('width', '100%');
    this.formParent.children(h('div').child(input), title, area);
  }
  getConfigInfo() { return {}; }
  openModal() { this.show(); }
  setConfigUrl(value) { this.urlInput.val(value); this.formUrl = value; }
}
