<script setup lang="ts">
import { useMessage } from 'naive-ui';

const message = useMessage();

const pageScreenshot = async () => {
  const body = document.querySelector('body');
  if (!body) {
    message.error('截图失败：未找到页面元素');
    return;
  }
  const success = await useHtml2Image(body, '页面截图');
  if (success) {
    message.success('截图下载成功');
  } else {
    message.error('截图下载失败，请重试');
  }
};
</script>

<template>
  <div class="space-x-1">
    <NButton type="primary" @click="pageScreenshot"> 页面截图 </NButton>
  </div>
</template>
