<template>
  <div><Checkbox v-model="configData.readonly">只读</Checkbox> <Checkbox v-model="configData.hidden">隐藏</Checkbox> <Checkbox v-model="configData.disabled">禁用</Checkbox></div>
</template>

<script>
export default {
  name: 'OperationAttr',
  _scopeId: 'data-v-48833221',
  props: ['configData'],
};
</script>
