/** 表头自定义排序控件的 Vue 2 渲染包装；选项和排序状态由 jheader-sort-options.js 提供。 */
import '../jmsheet/module-1358.js';
import * as normalizer from '../jmsheet/module-20.js';
import jheaderSortOptions from './jheader-sort-options.js';

/**
 * 渲染带提示气泡、排序图标与点击监听器的表头排序控件。
 *
 * @param {Function} createElement Vue 2 的虚拟节点创建函数。
 * @returns {object} 根节点为 `JheaderSort-wrap` 的虚拟 DOM。
 */
function renderJheaderSort(createElement) {
    const viewModel = this;
    const createNode = createElement;
    return createNode('div', { staticClass: 'JheaderSort-wrap' }, [
        createNode('Tooltip', {
            attrs: {
                placement: 'top',
                content: viewModel.getMsg(viewModel.curOrder)
            }
        }, [createNode('div', {
            staticClass: 'content',
            on: { click: viewModel.handleClick }
        }, [createNode('span', {
            staticClass: 'icon',
            class: [viewModel.curOrder]
        }, [
            createNode('SvgIcon', { attrs: { name: 'sort-up' } }),
            viewModel._v(' '),
            createNode('SvgIcon', { attrs: { name: 'sort-down' } })
        ], 1)])])
    ], 1);
}

/**
 * 归一化后的表头排序组件；保留旧组件的静态作用域标识。
 */
const JheaderSortComponent = normalizer.a(jheaderSortOptions, renderJheaderSort, [], false, null, '977f4c42', null).exports;

export default JheaderSortComponent;
