<template>
  <Transition name="fade">
    <div v-if="show" class="preview-mask" @click="close">
      <div class="close-btn">×</div>
      <img :src="imgUrl" class="preview-img" @click.stop />
      <div class="info-bar">
        <p>壁纸预览 - 帧享壁纸</p>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
// 接收父组件传过来的开关状态和图片地址
defineProps<{
  show: boolean;
  imgUrl: string;
}>();

const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};

const downloadImage = async (url: string) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = `wallpaper-${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(blobUrl);
  } catch (err) {
    alert('下载失败，请长按图片手动保存');
  }
};
</script>

<style scoped>
.preview-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.preview-img {
  max-width: 95%;
  max-height: 80%;
  object-fit: contain;
  border-radius: 4px;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
}

.close-btn {
  position: absolute;
  top: 30px;
  right: 30px;
  color: white;
  font-size: 44px;
  cursor: pointer;
  line-height: 1;
}

.info-bar {
  margin-top: 20px;
  color: white;
  text-align: center;
}

/* 渐变动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.download-btn {
  margin-top: 15px;
  padding: 10px 25px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(66, 185, 131, 0.4);
}
</style>