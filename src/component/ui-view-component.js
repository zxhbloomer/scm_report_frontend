/** 只读预览页面的 Vue 2 渲染组件，将业务传入的页面分析项排成可滚动的浮层。 */
import '../jmsheet/module-1356.js';
import '../jmsheet/module-1357.js';
import * as normalizer from '../jmsheet/module-20.js';
import uiViewOptions from './ui-view-options.js';

/**
 * 渲染预览配置中的自定义组件列表。
 *
 * @param {Function} createElement Vue 2 的虚拟节点创建函数。
 * @returns {object} 根节点为 `uiView` 的虚拟 DOM；每个配置项按 boxStyle 定位并保留监听器。
 */
function renderUiView(createElement) {
    const viewModel = this;
    const createNode = createElement;
    return createNode('div', { staticClass: 'uiView' }, viewModel._l(viewModel.pageConfig, (configItem) => {
        return [createNode('div', {
            staticClass: 'uiView-box',
            style: configItem.boxStyle
        }, [createNode(configItem.component, viewModel._b({
            key: configItem.key,
            tag: 'component',
            on: {
                customTableTitleSorts: viewModel.handlecustomTableTitleSorts
            }
        }, 'component', configItem, false))], 1)];
    }), 2);
}

/**
 * 归一化后的只读预览组件；保留旧组件的静态作用域标识和渲染缓存信息。
 */
const UiViewComponent = normalizer.a(uiViewOptions, renderUiView, [], false, null, 'c5f3d8e2', null).exports;

export default UiViewComponent;
