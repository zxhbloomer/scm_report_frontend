import { createElement as h } from './element.js';

export default class PrintQualitySlider {
  constructor(tag) {
    this.tag = tag;
    this.change = () => {};
    const wrapper = h('div', 'ty-slider-container');
    const input = h('input', 'ty-slider').attr('type', 'range').on('change', (event) => {
      this.handleChange(event.target.value);
    });
    const tip = h('div', 'ty-slider-tip').css('transform', 'translateX(-50%)');
    const arrow = h('div', 'ty-slider-tip-arrow');
    const text = h('div', 'ty-slider-tip-text');
    tip.children(arrow, text);
    wrapper.children(input, tip);
    this.el = wrapper;
    this.tip = tip;
    this.text = text;
    this.input = input;
    this.setSliderText(0);
  }

  setState(state) {
    this.el.disabled(state);
  }

  handleChange(value) {
    this.left = value;
    this.input.val(value);
    this.tip.css('left', `${value}%`);
    const quality = Math.ceil(value / 10);
    this.text.html(quality);
    this.change(this.tag, quality);
  }

  setSliderText(text) {
    this.input.val(text);
    this.text.html(text);
    const left = 10 * text;
    this.tip.css('left', `${left}%`);
    if (text == 0) this.text.html('打印清晰度');
  }
}
