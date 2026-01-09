<template>
  <div class="skeleton-wrapper" :style="{ width, height }">
    <div class="skeleton-content"></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  width?: string;
  height?: string;
}>();
</script>

<style scoped>
.skeleton-wrapper {
  background: #f2f2f2;
  overflow: hidden;
  border-radius: 8px;
}
.skeleton-content {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 37%, #f2f2f2 63%);
  background-size: 400% 100%;
  animation: skeleton-loading 1.4s ease infinite;
}
@keyframes skeleton-loading {
  0% { background-position: 100% 50%; }
  100% { background-position: 0 50%; }
}
</style>