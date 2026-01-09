<template>
  <div class="home">
    <h2 class="header">帧享壁纸 - 发现美好</h2>

    <div class="category-bar">
      <button 
        v-for="tab in ['风景', '动漫', '架构', '动物']" 
        :key="tab"
        @click="changeCategory(tab)"
        :class="{ active: currentTab === tab }"
      >
        {{ tab }}
      </button>
    </div>
    
    <div v-if="loading" class="skeleton-list">
       <Skeleton v-for="n in 6" :key="n" width="48%" height="250px" />
    </div>

    <Waterfall v-else :list="wallpaperList" @clickCard="handlePreview">
      <template #item="{ data }">
        <div class="image-card">
          <img 
            :src="data.url" 
            class="pic" 
            :class="{ 'loaded': true }" 
            :alt="data.title" 
          />
          <div class="image-info">
            <span class="tag">HD</span>
            <p class="title">{{ data.title }}</p>
          </div>
        </div>
      </template>
    </Waterfall>

    <Preview 
      :show="isPreviewShow" 
      :imgUrl="currentImg" 
      @close="isPreviewShow = false" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Waterfall from '../components/Layout/Waterfall.vue';
import Skeleton from '../components/Base/Skeleton.vue';
import Preview from '../components/Base/Preview.vue';
// import { vLazy } from '../directives/vLazy'; // 暂时注释，确认为图片源问题

interface WallpaperData {
  id: number;
  url: string;
  width: number;
  height: number;
  title: string;
}

const loading = ref(true);
const wallpaperList = ref<WallpaperData[]>([]);
const currentTab = ref('风景');

const isPreviewShow = ref(false);
const currentImg = ref('');

const fetchData = async () => {
  console.log('--- 开始获取数据 ---'); // 监控点 1
  loading.value = true;
  
  try {
    // 模拟一个更短的延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newData = Array.from({ length: 10 }).map((_, i) => {
      const randomHeight = 300 + (i % 3) * 100;
      
      // 修改 Home.vue 中的 fetchData
      const imageUrl = `https://picsum.photos/400/${randomHeight}?random=${i}&t=${Date.now()}`;
      return {
        id: Date.now() + i,
        url: imageUrl,
        width: 400,
        height: randomHeight,
        title: `${currentTab.value}测试 ${i + 1}`
      };
    });

    console.log('--- 数据生成成功 ---', newData); // 监控点 2
    wallpaperList.value = newData;
  } catch (err) {
    console.error('--- 获取数据出错 ---', err);
  } finally {
    loading.value = false;
    console.log('--- 加载结束 ---'); // 监控点 3
  }
};
const changeCategory = (tab: string) => {
  if (currentTab.value === tab) return;
  currentTab.value = tab;
  fetchData();
};

const handlePreview = (item: WallpaperData) => {
  currentImg.value = item.url;
  isPreviewShow.value = true;
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.header {
  text-align: center;
  padding: 20px 0;
  color: #2c3e50;
  margin: 0;
}

.category-bar {
  display: flex;
  justify-content: space-around;
  padding: 10px;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 10;
}

.category-bar button {
  padding: 6px 15px;
  border-radius: 20px;
  border: 1px solid #eee;
  background: #f5f5f5;
  cursor: pointer;
}

.category-bar button.active {
  background: #42b983;
  color: white;
  border-color: #42b983;
}

.skeleton-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 10px;
  gap: 10px;
}

.image-card {
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  margin-bottom: 5px;
}

.pic {
  width: 100%;
  display: block;
  /* 【重要修改】：确保图片初始可见度，避免动画没触发导致的隐藏 */
  opacity: 1; 
  min-height: 150px;
  background: #f0f0f0;
  transition: transform 0.3s;
}

.pic:hover {
  transform: scale(1.05);
}

.image-info {
  padding: 10px;
}

.tag {
  font-size: 10px;
  background: #42b983;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
}

.title {
  margin: 5px 0 0 0;
  font-size: 14px;
  font-weight: 500;
  color: #333;
}
</style>