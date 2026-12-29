import * as eventBus from '../jmsheet/module-58.js';
import stringify from '../jmsheet/module-106.js';

let el = {};
let viewing = false;
export default {
  name: 'uiView',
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
    handlecustomTableTitleSorts(event) {
      const key = `${event.ri}-${event.ci}`;
      el[key] = event.data;
      xs.sheet.uiViewTemp[key] = event.data.order;
      xs.sheet.onSettingEvent('custom-sort', stringify(el));
    },
    viewerImg(images) {
      if (!viewing) {
        viewing = true;
        this.$viewerApi({ images });
        setTimeout(() => { viewing = false; }, 500);
      }
    },
  },
};
