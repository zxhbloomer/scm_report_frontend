<script>
/**
 * 只读预览页面的 Vue 2 单文件组件。
 *
 * 页面分析项由宿主投影到 `pageConfig`；组件按 `boxStyle` 定位并承载动态业务组件。
 * 保留旧构建的显式作用域标识，使迁移后的样式仍命中同一实例。
 */
import * as eventBus from '../jmsheet/module-58.js';
import stringify from '../jmsheet/module-106.js';

let el = {};
let viewing = false;

export default {
  name: 'uiView',
  _scopeId: 'data-v-c5f3d8e2',
  data() { return { pageConfig: [] }; },
  created() {
    const vm = this;
    eventBus.a.on('uiView:setPageConfig', (config) => {
      const sheet = xs.sheet;
      if (!sheet.uiViewTemp) sheet.uiViewTemp = {};
      el = [];
      vm.pageConfig = vm.analysis(config);
    });
  },
  methods: {
    /** 把宿主页面配置投影为预览组件的可渲染数据，并补入已保存的排序顺序。 */
    analysis(config) {
      const sheet = xs.sheet;
      config.forEach((item) => {
        if (item.type === 'customTableTitleSorts') {
          const key = `${item.ri}-${item.ci}`;
          const order = sheet.uiViewTemp[key];
          if (order) {
            item.customTableTitleSorts = { ...item.customTableTitleSorts, order };
            el[key] = item.customTableTitleSorts;
          }
        }
      });
      return config;
    },
    /** 接收表头排序变化，更新当前预览配置并通知工作表宿主。 */
    handlecustomTableTitleSorts(event) {
      const key = `${event.ri}-${event.ci}`;
      el[key] = event.data;
      xs.sheet.uiViewTemp[key] = event.data.order;
      xs.sheet.onSettingEvent('custom-sort', stringify(el));
    },
    /** 以 500 毫秒节流打开业务图片查看器，防止重复触发预览。 */
    viewerImg(images) {
      if (!viewing) {
        viewing = true;
        this.$viewerApi({ images });
        setTimeout(() => { viewing = false; }, 500);
      }
    },
  },
  /**
   * 渲染只读预览中的动态组件列表。
   *
   * @param {Function} createElement Vue 2 虚拟节点创建函数。
   * @returns {object} 根节点为 `uiView` 的虚拟 DOM。
   */
  render(createElement) {
    const viewModel = this;
    const createNode = createElement;
    return createNode('div', { staticClass: 'uiView' }, viewModel._l(viewModel.pageConfig, (configItem) => {
      return [createNode('div', {
        staticClass: 'uiView-box',
        style: configItem.boxStyle,
      }, [createNode(configItem.component, viewModel._b({
        key: configItem.key,
        tag: 'component',
        on: { customTableTitleSorts: viewModel.handlecustomTableTitleSorts },
      }, 'component', configItem, false))], 1)];
    }), 2);
  },
};
</script>

<style>
.uiView-box[data-v-c5f3d8e2] {
    cursor: pointer;
    height: 100%;
    pointer-events: auto;
    position: absolute;
    width: 100%
}.uiView-box>[data-v-c5f3d8e2] {
    height: 100%;
    position: relative;
    width: 100%
}
</style>
