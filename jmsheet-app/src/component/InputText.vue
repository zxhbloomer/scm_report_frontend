<template>
  <div class="box InputText-wrap">
    <Input v-bind="$attrs" v-model="configData[dynamicKey]" />
  </div>
</template>

<script>
export default {
  name: 'InputText',
  _scopeId: 'data-v-02a28453',
  props: ['configData', 'dynamicKey'],
};
</script>
