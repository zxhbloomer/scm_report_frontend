<template>
  <!-- 填报表单的属性面板根节点；id 同时是旧版 PerfectScrollbar 的挂载选择器。 -->
  <div id="panel-wrap" ref="panelWrapRef" class="panel-wrap">
    <div v-if="loading" class="loading"></div>
    <ul v-else :class="{ emptyComponent: configData.componentFlag == '' }">
      <!-- 旧版把空状态节点放在每个属性项之后；它由 emptyComponent CSS 控制显隐，保留原有渲染顺序。 -->
      <template v-for="(item, index) in attrConfig">
        <li v-if="filter(item)" :key="item.componentName" :class="item.componentName">
          <p class="title">{{ item.title }}</p>
          <!-- 动态子组件接收当前表单配置；组件切换由事件总线的 toggleComponent 监听重置面板，旧模板未绑定本地事件处理器。 -->
          <component
            :is="getComponentByName(item.componentName)"
            v-bind="getComponentProps(item)"
            :configData="configData"
            :disabled="!configData.componentFlag"
          ></component>
        </li>
        <div v-if="configData.componentFlag == ''" class="emptyArea">
          <SvgIcon name="empty" className="emptyIcon"></SvgIcon>
          <span>无组件属性~</span>
        </div>
      </template>
    </ul>
  </div>
</template>

<script>
/**
 * @file 填报表单右侧的属性编辑面板。
 * @description 按组件元数据渲染属性项，把表单配置变更同步给设计器；保留旧 Vue 2 编译选项的公开数据、监听和方法。
 */
import eventBus from '../core/event.js';
import componentContext from '../config/component-context.js';
import {
  collectComponents,
  createDefaultFormConfig,
  defaultBaseConfig,
  getAttributeGroups,
} from '../config/component-metadata.js';
import { PerfectScrollbar } from '../jmsheet/module-622.js';

/** 旧版在模块加载时把组件上下文的全部默认导出按 name 编入查找表。 */
const componentByName = {};
componentContext.keys().forEach((request) => {
  const loadedModule = componentContext(request);
  const component = loadedModule.default;
  componentByName[component.name] = component;
});

/** 旧版模块级滚动条引用；后挂载实例覆盖前实例，更新时只操作最后一次挂载的面板。 */
let scrollbarInstance = null;

/**
 * 筛出作为默认入口的组件属性组。
 * @returns {Array<object>} 只包含 ChooseComponent 元数据的新数组。
 */
function getDefaultAttrConfig() {
  return getAttributeGroups().filter((group) => group.componentName === 'ChooseComponent');
}

export default {
  name: 'AttrPanel',
  _scopeId: 'data-v-015ccc92',
  /**
   * 提供属性面板的初始加载状态、属性项和表单默认配置。
   * @returns {{ loading: boolean, attrConfig: Array<object>, configData: object }} 独立的数据初始值。
   */
  data() {
    return {
      loading: false,
      attrConfig: getDefaultAttrConfig(),
      configData: createDefaultFormConfig(),
    };
  },
  /**
   * 订阅共享事件总线。setConfigData 在下一帧切换配置；toggleComponent 沿用原逻辑立即重建组件配置。
   * 原版没有 beforeDestroy 取消订阅，模块生命周期由独立宿主管理，故保留监听器存续方式。
   * @returns {void}
   */
  created() {
    const panel = this;
    eventBus.on('setConfigData', (nextConfig) => {
      panel.loading = true;
      panel.$nextTick(() => {
        if (nextConfig) {
          panel.configData = nextConfig;
          const metadata = collectComponents().find((item) => item.value === nextConfig.componentFlag);
          panel.attrConfig = metadata.attrConfig;
        } else {
          panel.configData = createDefaultFormConfig();
          panel.attrConfig = getDefaultAttrConfig();
        }
        panel.loading = false;
        setTimeout(() => {
          scrollbarInstance?.update();
        }, 0);
      });
    });
    eventBus.on('toggleComponent', (componentFlag) => {
      if (componentFlag) {
        const field = panel.configData.componentFlag ? panel.configData.field : panel.createField();
        const metadata = collectComponents().find((item) => item.value === componentFlag);
        // 先读取 metadata.dataConfig，让缺失的元数据与原版一样在此处抛出异常。
        const componentDefaults = metadata.dataConfig;
        panel.configData = {
          ...defaultBaseConfig,
          ...componentDefaults,
          componentFlag,
          component: metadata.tag,
          field,
        };
        panel.attrConfig = metadata.attrConfig;
      }
    });
  },
  watch: {
    /**
     * 深度监听当前表单配置，清除失去必填标记的关联标签并广播给设计器。
     * 回调参数沿用旧名称；side effect 包括写回 label/labelText、删除关联单元格的 fillFormLabel。
     * @param {object} nextConfig 当前配置对象（深度监听的 newValue 与原版形参语义一致）。
     * @returns {void}
     */
    configData: {
      deep: true,
      handler(nextConfig) {
        // 只有取消整个组件的必填且已有标签时，才连带清除关联单元格的填报表单标签。
        if (nextConfig.required === false && (nextConfig.label || nextConfig.labelText)) {
          nextConfig.label = '';
          nextConfig.labelText = '';
          if (Array.isArray(nextConfig.requiredRelevanceCell)) {
            const [rowIndex, colIndex] = nextConfig.requiredRelevanceCell;
            const relatedCell = xs.data.getCell(rowIndex, colIndex);
            if (relatedCell) delete relatedCell.fillFormLabel;
            delete nextConfig.requiredRelevanceCell;
          }
        }
        eventBus.emit('onConfigDataChange', nextConfig);
        console.log('数据变动了,:', nextConfig);
      },
    },
  },
  /**
   * 挂载旧版 PerfectScrollbar；依赖当前文档里的 #panel-wrap，沿用模块级单实例引用。
   * @returns {void}
   */
  mounted() {
    scrollbarInstance = new PerfectScrollbar('#panel-wrap');
  },
  methods: {
    /**
     * 判断属性项是否应显示。旧版故意使用松散比较，以保留 required 为字符串 '0' 时隐藏标签的属性契约。
     * @param {{ componentName: string }} item 当前属性组元数据。
     * @returns {boolean} 非标签项恒显示；标签项仅作用于非零必填配置。
     */
    filter(item) {
      return item.componentName !== 'Label' || this.configData.required != 0;
    },
    /**
     * 按旧宿主契约，在没有可提交子表时移除数据绑定项及其配置值。
     * `vm` 是历史外挂脚本提供的裸全局，不属于本 SFC 的响应式状态；保留用于行为一致。
     * @param {{ attrConfig: Array<{ componentName: string }> }} item 当前属性组元数据。
     * @returns {void}
     */
    filterBindDb(item) {
      if (vm.submitTables == null || !vm.submitTables.length) {
        const bindIndex = item.attrConfig.findIndex((group) => group.componentName === 'BindDb');
        // 原实现仅在确实移除 BindDb 属性组时清理绑定配置；未找到时必须保留 dbFieldBind。
        if (bindIndex !== -1) {
          item.attrConfig.splice(bindIndex, 1);
          delete this.configData.dbFieldBind;
        }
      }
    },
    /**
     * 根据组件 name 查找已注册的 Vue 组件选项。
     * @param {string} name 组件名称。
     * @returns {object|undefined} 找到的组件定义，缺失时保持 undefined。
     */
    getComponentByName(name) {
      return componentByName[name];
    },
    /**
     * 取得动态组件透传属性；未提供或 null/undefined 时返回新的空对象。
     * @param {{ componentProps?: object }} item 属性组元数据。
     * @returns {object} 用于 v-bind 的属性对象。
     */
    getComponentProps(item) {
      return item.componentProps ?? {};
    },
    /**
     * 为新加入的组件生成字段名；沿用时间戳加六位随机串的旧格式。
     * @returns {string} 形如 key_<毫秒时间戳>_<六位数字> 的字段标识。
     */
    createField() {
      return `key_${Date.now()}_${Math.random().toString().substr(-6)}`;
    },
  },
};
</script>

<style>
/* 从独立工程拆分块 scope-015ccc92.css 原样迁入；保留显式 data-v-015ccc92 作用域。 */
.panel-wrap[data-v-015ccc92] {
    font-family: -apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Hiragino Sans GB,Microsoft YaHei,Helvetica Neue,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol;
    height: 100%;
    overflow: auto;
    padding: 0 16px 0 8px;
    position: relative
}.panel-wrap[data-v-015ccc92] .ivu-input {
    height: 28px
}.panel-wrap[data-v-015ccc92] * {
    font-size: 12px!important
}.panel-wrap .emptyArea[data-v-015ccc92] {
    display: none
}.panel-wrap .emptyComponent[data-v-015ccc92] {
    display: flex;
    flex-direction: column
}.panel-wrap .emptyComponent .emptyArea[data-v-015ccc92] {
    align-items: center;
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
    padding-top: 200px
}.panel-wrap .emptyComponent .emptyArea span[data-v-015ccc92] {
    color: #a6a6a6
}.panel-wrap .emptyComponent .emptyArea .emptyIcon[data-v-015ccc92] {
    height: 70px;
    width: 60px
}.panel-wrap li[data-v-015ccc92] {
    border-bottom: 1px solid #dcdee2;
    list-style: none;
    padding: 14px 0 10px
}.panel-wrap li[data-v-015ccc92]:first-child {
    padding-top: 0
}.panel-wrap li.BindDb[data-v-015ccc92] {
    padding-bottom: 0
}.panel-wrap li .title[data-v-015ccc92] {
    line-height: 32px
}[data-v-015ccc92] .ivu-poptip-popper {
    min-width: auto
}[data-v-015ccc92] .ivu-poptip-popper .ivu-poptip-arrow:after {
    border-top-color: rgba(0,0,0,.8)
}[data-v-015ccc92] .ivu-poptip-popper .ivu-poptip-inner {
    background-color: rgba(0,0,0,.8)
}[data-v-015ccc92] .ivu-poptip-popper .ivu-poptip-body-content-inner {
    color: #fff
}[data-v-015ccc92] .ivu-poptip-popper .ivu-poptip-inner {
    box-shadow: none
}
</style>
