/**
 * 工作表内置 Vue 2 视图的宿主适配器。
 *
 * 宿主只负责创建挂载节点、保存 Vue 组件实例，以及把工作表数据投影为页面配置。
 * 设计与只读预览分别挂载到 `uiDesign-app` 和 `uiView-app`；沿用页面已有的全局 Vue 2 运行时。
 */
import { isPlainObject } from '../core/app-utils.js';
import * as eventBus from '../jmsheet/module-58.js';
import UiDesign from './ui-design.js';
import UiViewComponent from './ui-view-component.js';
import JheaderSortComponent from './jheader-sort-options-component.js';

/**
 * 设计模式宿主：创建 `#uiDesign-app/#uiDesign-root` 并挂载设计器组件。
 */
export class UiDesignHost {
    /**
     * 挂载设计器并回写工作表实例上的 `vmUiDesign`。
     *
     * @param {{sheet: object, data?: object}} options 宿主工作表及历史数据参数。
     */
    constructor(options) {
        void options.data;
        const sheet = options.sheet;
        const appContainer = document.createElement('div');
        appContainer.id = 'uiDesign-app';
        appContainer.innerHTML = "<div id='uiDesign-root'></div>";
        const mountHost = document.querySelector('#jm-sheet-wrapper .jm-sheet-sheet') ?? document.body;
        mountHost.appendChild(appContainer);
        const vueRoot = new Vue({
            render: (createElement) => createElement(UiDesign)
        }).$mount('#uiDesign-root');
        sheet.vmUiDesign = vueRoot.$children[0];
    }
}

/**
 * 只读预览宿主：挂载页面分析项、登记自定义表头排序组件并同步配置和滚动位置。
 */
export class UiViewHost {
    /**
     * 创建只读预览实例并保存工作表引用。
     *
     * @param {{sheet: object, data?: object}} options 宿主工作表及历史数据参数。
     */
    constructor(options) {
        void options.data;
        const sheet = options.sheet;
        const appContainer = document.createElement('div');
        appContainer.id = 'uiView-app';
        appContainer.innerHTML = "<div id='uiView-root'></div>";
        const mountHost = document.querySelector('#jm-sheet-wrapper') ?? document.body;
        mountHost.appendChild(appContainer);
        const vueRoot = new Vue({
            render: (createElement) => createElement(UiViewComponent)
        }).$mount('#uiView-root');
        sheet.uiViewApp = vueRoot.$children[0];
        this.uiViewApp = sheet.uiViewApp;
        this.sheet = sheet;
        this.customComponent();
    }

    /**
     * 登记由表头排序业务事件渲染的全局 Vue 组件。
     *
     * @returns {void}
     */
    customComponent() {
        Vue.component('JheaderSort', JheaderSortComponent);
    }

    /**
     * 将页面行数据里启用的自定义表头排序项投影为预览组件配置并广播给预览实例。
     *
     * 仅普通对象行参与；单元格缺省为 `{}`，但其值为 null 时仍按旧行为读取属性。
     * 文本只在为字符串时去除首尾空白；定位字段沿用 `getCellLocation` 的四项像素值并转换为 CSS 字符串。
     *
     * @param {Object<string,object>} rows 以行列索引为键的页面行数据。
     * @returns {void}
     */
    setPageJson(rows) {
        const pageConfig = [];
        for (const [rowKey, rowValue] of Object.entries(rows)) {
            if (!isPlainObject(rowValue)) {
                continue;
            }
            const cells = rowValue.cells;
            for (const [colKey, cellValue] of Object.entries(cells)) {
                const cell = cellValue === undefined ? {} : cellValue;
                const sortSetting = cell.customTableTitleSorts;
                if (sortSetting != null && sortSetting.enabled) {
                    const location = this.getCellLocation({ rIndex: rowKey, cIndex: colKey });
                    const { boxLeft, boxTop, boxWidth, boxHeight } = location;
                    let text = cell?.text;
                    if (typeof text === 'string') {
                        text = text.trim();
                    }
                    pageConfig.push({
                        component: 'JheaderSort',
                        type: 'customTableTitleSorts',
                        ri: +rowKey,
                        ci: +colKey,
                        key: `${rowKey}-${colKey}`,
                        text,
                        customTableTitleSorts: sortSetting,
                        boxStyle: {
                            left: `${boxLeft}px`,
                            top: `${boxTop}px`,
                            width: `${boxWidth}px`,
                            height: `${boxHeight}px`
                        }
                    });
                }
            }
        }
        eventBus.a.emit('uiView:setPageConfig', pageConfig);
    }

    /**
     * 计算工作表单元格在预览容器中的位置与尺寸。
     *
     * @param {{rIndex: number|string, cIndex: number|string}} target 行列索引（可为数字字符串）。
     * @returns {{boxLeft:number,boxTop:number,boxWidth:number,boxHeight:number}} 扣除滚动并保留旧的内边距常量。
     */
    getCellLocation(target) {
        const { rIndex, cIndex } = target;
        const sheet = this.sheet;
        const data = sheet.data;
        const scroll = data.scroll;
        // 旧实现只消费可视滚动偏移；保留对象读取以维持调用痕迹。
        void scroll.ri;
        void scroll.ci;
        const scrollLeft = scroll.x;
        const scrollTop = scroll.y;
        const cellBounds = data.cellRect(rIndex, cIndex);
        const { left, top, width, height } = cellBounds;
        const tableOffset = sheet.getTableOffset();
        void tableOffset.width;
        void tableOffset.height;
        return {
            boxLeft: left - scrollLeft + 2,
            boxTop: top - scrollTop + 2,
            boxWidth: width - 5,
            boxHeight: height - 5
        };
    }

    /**
     * 在工作表滚动后把每个已渲染预览项的定位更新为当前单元格可视坐标。
     *
     * @returns {void}
     */
    handlePageScroll() {
        const pageConfig = this.uiViewApp.pageConfig;
        pageConfig.forEach((configItem) => {
            const sheetData = this.sheet.data;
            const scroll = sheetData.scroll;
            const scrollLeft = scroll.x;
            const scrollTop = scroll.y;
            const cellBounds = sheetData.cellRect(configItem.ri, configItem.ci);
            const left = cellBounds.left - scrollLeft + 2;
            const top = cellBounds.top - scrollTop + 2;
            configItem.boxStyle = {
                ...configItem.boxStyle,
                top: `${top}px`,
                left: `${left}px`
            };
        });
    }
}
