<script setup lang="ts">
import { echarts } from '~/utils';
import { BaseEchartsProps } from '~/types';

defineOptions({ name: 'Echarts' });
const props = defineProps<BaseEchartsProps>();

const { isDark } = useTheme();
const chartRef = ref<HTMLElement>();
const chartInstance = shallowRef<echarts.ECharts>();

const themeMode = computed(() => (isDark.value ? 'dark' : 'light'));

// init chart
const initChart = () => {
  if (chartRef.value) {
    const existInstance = echarts.getInstanceByDom(chartRef.value);
    if (existInstance) {
      existInstance.dispose();
    }
    chartInstance.value = echarts.init(chartRef.value, themeMode.value);

    const chartOptions = { ...props.options, backgroundColor: 'transparent' };

    chartInstance.value.setOption(chartOptions);
  }
};

// reset chart size
const resizeChart = () => {
  chartInstance.value?.resize();
};

watch(themeMode, () => {
  chartInstance.value?.dispose();
  initChart();
});

onMounted(() => {
  initChart();
  window.addEventListener('resize', resizeChart);
});

onUnmounted(() => {
  chartInstance.value?.dispose();
  window.removeEventListener('resize', resizeChart);
});
</script>

<template>
  <div ref="chartRef" />
</template>
