<template>
  <div class="ComponentPanel-wrap">
    <div v-for="(group, groupIndex) in data" :key="groupIndex" class="category-area">
      <span class="category-title">{{ group.title }}</span>
      <ul class="category-content">
        <li
          v-for="(item, itemIndex) in group.list"
          :key="itemIndex"
          draggable="true"
          @dragstart="handleDragstart($event, item)"
        >
          <SvgIcon :name="item.value" className="icon" />
          <span>{{ item.name }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
const getComponents = require('../jmsheet/module-97.js').d;
const defer = require('../jmsheet/module-21.js');
const eventModule = require('../jmsheet/module-58.js');

export default {
  name: 'ComponentPanel',
  _scopeId: 'data-v-4613efa3',
  data() {
    return { data: [] };
  },
  created() {
    const groups = [
      { category: 1, title: '基础组件', list: [] },
      { category: 2, title: '高级组件', list: [] },
      { category: 3, title: '系统组件', list: [] },
    ];
    const components = getComponents();
    for (const group of groups) {
      group.list = components.filter(item => {
        if (!item.category) item.category = 1;
        return item.category == group.category;
      });
    }
    this.data = groups;
  },
  mounted() {
    const root = document.querySelector('.jm-sheet');
    root.addEventListener('drop', this.handleDrop, false);
    root.addEventListener('dragover', this.handleDragover, false);
  },
  methods: {
    handleDragstart(event, item) {
      event.dataTransfer.setData('componentFlag', item.value);
    },
    handleDragover(event) {
      if (event.dataTransfer.getData('componentFlag')) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
    handleDrop(event) {
      const componentFlag = event.dataTransfer.getData('componentFlag');
      if (componentFlag) {
        const rect = xs.data.getCellRectByXY(event.offsetX, event.offsetY);
        const ri = rect.ri;
        const ci = rect.ci;
        event.stopPropagation();
        event.preventDefault();
        xs.sheet.fillFormDesign.clickCell({ ri, ci });
        defer(() => { eventModule.a.emit('toggleComponent', componentFlag); }, 0);
      }
    },
  },
};
</script>
