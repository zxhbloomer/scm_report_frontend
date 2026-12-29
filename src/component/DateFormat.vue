<template>
  <div><Input type="text" v-bind="$attrs" v-model="configData.dateFormat" /></div>
</template>

<script>
export default {
  name: 'DateFormat',
  _scopeId: 'data-v-924810b4',
  props: ['configData'],
};
</script>
