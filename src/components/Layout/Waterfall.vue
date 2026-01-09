<template>
  <div class="waterfall-columns">
    <div v-for="item in list" :key="item.id" class="waterfall-item" @click="$emit('clickCard', item)">
      <slot name="item" :data="item"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ list: any[] }>();
defineEmits(['clickCard']);
</script>

<style scoped>
.waterfall-columns {
  /* 使用 CSS 原生的 column 布局，这是最稳妥的瀑布流实现方式 */
  column-count: 2;
  column-gap: 12px;
  padding: 12px;
}

.waterfall-item {
  break-inside: avoid; /* 防止图片被截断到两列 */
  margin-bottom: 12px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}
</style>