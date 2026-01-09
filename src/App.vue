<template>
  <div class="app-container">
    <Home />
  </div>
</template>

<script setup lang="ts">
import Home from './views/Home.vue';
</script>

<style>
/* 这里写一点全局的基础样式 */
body {
  margin: 0;
  padding: 0;
  background-color: #f7f8fa; /* 浅灰色背景，护眼 */
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

.app-container {
  max-width: 600px; /* 模拟手机宽度 */
  margin: 0 auto;   /* 居中显示 */
  min-height: 100vh;
  background-color: #fff;
}
</style>