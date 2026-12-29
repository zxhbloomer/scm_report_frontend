<script>
/**
 * 工作表 SVG 图标的 Vue 2 单文件组件。
 *
 * 图标本体来自全局 SVG sprite；组件只生成对 sprite 符号的引用，并保留旧构建的作用域标识。
 */
export default {
  name: 'SvgIcon',
  _scopeId: 'data-v-ab1c7200',
  props: {
    /** 图标在 sprite 中的名称。 */
    name: { type: String, required: true },
    /** 追加到图标根元素上的自定义类名，默认为空字符串。 */
    className: { type: String, default: '' },
  },
  computed: {
    /** @returns {string} 指向对应 sprite 符号的 `use` 引用。 */
    iconName() { return `#sheet-svg-icon-${this.name}`; },
    /** @returns {string} 图标基础类名、名称类名及外部传入类名的组合。 */
    svgClass() { return `sheet-svg-icon sheet-svg-icon-${this.name} ${this.className}`; },
  },
};
</script>

<template>
  <svg :class="svgClass" aria-hidden="true">
    <use :xlink:href="iconName"></use>
  </svg>
</template>

<style>
.sheet-svg-icon[data-v-ab1c7200] {
    fill: currentColor;
    height: 16px;
    overflow: hidden;
    vertical-align: middle;
    width: 16px
}
</style>
