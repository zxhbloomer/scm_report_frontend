<template>
  <div class="chooseComponent">
    <i-select v-if="show" v-model="selectVal" filterable :transfer="true" @on-change="handleChange">
      <i-option v-for="(item, index) in viewComponents" :key="index" :value="item.value" :label="item.name">
        <span class="icon" :class="item.value"></span>
        <span>{{ item.name }}</span>
      </i-option>
    </i-select>
  </div>
</template>

<script>
import eventBus from '../core/event.js';
import registry from '../jmsheet/module-97.js';

export default {
  name: 'ChooseComponent',
  _scopeId: 'data-v-46e944a7',
  props: ['configData'],
  data() {
    return {
      show: true,
      selectVal: '',
      viewComponents: registry.d(),
    };
  },
  watch: {
    'configData.componentFlag': {
      immediate: true,
      deep: true,
      handler(value, oldValue) {
        this.selectVal = value;
        if (value == '' && oldValue) {
          this.show = false;
          this.$nextTick(() => {
            this.show = true;
          });
        }
      },
    },
  },
  methods: {
    handleChange(value) {
      eventBus.emit('toggleComponent', value);
    },
  },
};
</script>
