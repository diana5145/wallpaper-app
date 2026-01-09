// src/directives/vLazy.ts
import { type DirectiveBinding } from 'vue';

export const vLazy = {
  // 当元素第一次挂载时
  mounted(el: HTMLImageElement, binding: DirectiveBinding) {
    el.setAttribute('data-src', binding.value); // 存入 data-src
    observe(el);
  },
  // 重点：当图片地址（binding.value）更新时，重新观察
  updated(el: HTMLImageElement, binding: DirectiveBinding) {
    el.classList.remove('loaded'); // 移除加载成功类名
    el.src = ''; // 先清空旧图
    el.setAttribute('data-src', binding.value);
    observe(el);
  }
};

// 抽离出观察逻辑
function observe(el: HTMLImageElement) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const src = el.getAttribute('data-src');
      if (entry.isIntersecting && src) {
        el.src = src;
        el.onload = () => el.classList.add('loaded');
        observer.unobserve(el);
      }
    });
  });
  observer.observe(el);
}