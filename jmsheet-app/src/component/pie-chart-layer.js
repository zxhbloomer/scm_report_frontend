import { createElement as h } from './element.js';
import echarts from '../jmsheet/module-250.js';

export const defaultChartOption = {
  title: { text: 'JEECG系统登陆情况统计', subtext: '真实数据', left: 'center' },
  tooltip: { trigger: 'item', formatter: '{b} : {c} ({d}%)' },
  legend: { bottom: 10, left: 'center', data: ['IE', 'Safari', 'Firefox', 'Opera', 'Chrome'] },
  series: [{
    type: 'pie', radius: '65%', center: ['50%', '50%'], selectedMode: 'single',
    data: [{ value: 1021, name: 'IE' }, { value: 87, name: 'Safari' }, { value: 582, name: 'Firefox' }, { value: 123, name: 'Opera' }, { value: 2451, name: 'Chrome' }],
  }],
};

export default class PieChartLayer {
  constructor(width, height) {
    const el = h('div', 'ty-layer-chart pie');
    this.el = el;
    if (width) this.el.css('width', `${Number(width)}px`);
    if (height) this.el.css('height', `${Number(height)}px`);
    this.option = null;
  }
  init(option) {
    if (this.chartInstance) this.chartInstance.dispose();
    if (!option) option = defaultChartOption;
    this.option = option;
    const instance = echarts.init(this.el.el);
    instance.setOption(this.option);
    this.chartInstance = instance;
    return this;
  }
  resetOption(option) { this.chartInstance.setOption(option); }
  draw(option) { this.option = option; this.chartInstance.setOption(option); }
  setData(option, data) { if (data) option.series[0].data = data; this.option = option; console.log('setDataoption', this.option); this.chartInstance.setOption(option); }
  getOption() {
    const option = JSON.parse(JSON.stringify(this.option));
    if (option.backgroundColor && option.backgroundColor.image) {
      const src = option.backgroundColor.src;
      option.backgroundColor = { src };
    }
    return option;
  }
  resize() { this.chartInstance.resize('auto', 'auto'); }
  getImageSrc() { return this.chartInstance.getDataURL({ pixelRatio: 10 }); }
  reloadData(series) { this.chartInstance.setOption({ series }); }
  getChartImage(ready) {
    return new Promise((resolve) => {
      if (ready) resolve(this.chartInstance.getDataURL({ pixelRatio: 10 }));
      else this.chartInstance.on('finished', () => resolve(this.chartInstance.getDataURL({ pixelRatio: 10 })));
    });
  }
  getChartImageForCanvas() {
    return new Promise((resolve) => {
      this.chartInstance.on('finished', () => resolve(this.chartInstance.getDataURL({ pixelRatio: 10 })));
      const option = this.chartInstance.getOption();
      this.chartInstance.setOption(option);
    });
  }
}
