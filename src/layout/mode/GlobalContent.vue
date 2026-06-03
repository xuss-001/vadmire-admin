<script setup lang="ts">
import { IS_RELOAD_CONTENT, RELOAD_CONTENT, KEEP_ALIVE_MAX } from '~/common';
import GlobalTabBar from '~/layout/components/GlobalTabBar.vue';

const vadmireConfigStore = useVAdmireConfigStore();
const routeMenuStore = useRouteMenuStore();

const isReloadContent = ref<boolean>(false);
const routeVersionMap = ref<Record<string, number>>({});

watch(
  () => routeMenuStore.isMountedRoute,
  (mounted) => {
    if (!mounted) routeVersionMap.value = {};
  },
);

// Duration for the reload transition overlay.
// Must be long enough for KeepAlive to fully deactivate the old component
// and for the DOM to settle before the fresh instance mounts, but short
// enough to avoid a perceptible blank pause. 300ms aligns with typical
// CSS transition durations and has been found reliable in practice.
const RELOAD_TRANSITION_MS = 300;

const reloadContent = () => {
  const currentPath = useRouter().currentRoute.value.path;
  routeVersionMap.value = {
    ...routeVersionMap.value,
    [currentPath]: (routeVersionMap.value[currentPath] || 0) + 1,
  };
  isReloadContent.value = true;
  setTimeout(() => {
    isReloadContent.value = false;
  }, RELOAD_TRANSITION_MS);
};

provide(IS_RELOAD_CONTENT, isReloadContent);
provide(RELOAD_CONTENT, reloadContent);
</script>

<template>
  <GlobalTabBar
    v-if="vadmireConfigStore.isVisibleTabBar"
    :class="[vadmireConfigStore.fixedTabBar ? 'sticky z-10 top-0 bg-vPageBgColor dark:bg-vPageBgDarkColor' : 'static']"
  />
  <div v-if="!isReloadContent">
    <RouterView v-slot="{ Component, route }">
      <Transition :name="vadmireConfigStore.pageTransition" mode="out-in" appear>
        <KeepAlive v-if="(route.meta.cache ?? true) || route.meta.cache" :max="KEEP_ALIVE_MAX">
          <Component
            :is="Component"
            :key="route.path + '-' + (routeVersionMap[route.path] || 0)"
            class="p-2"
          />
        </KeepAlive>
        <component
          :is="Component"
          v-else
          :key="route.path + '-' + (routeVersionMap[route.path] || 0)"
          class="p-2"
        />
      </Transition>
    </RouterView>
  </div>
  <div
    v-else
    class="w-full flex items-center justify-center"
    :style="{ height: vadmireConfigStore.contentContainerHeight }"
  >
    <NSpin size="medium">
      <template #description> 重新加载中... </template>
    </NSpin>
  </div>

  <NBackTop :right="40">
    <div class="text-xl">
      <icon-ph:rocket-bold />
    </div>
  </NBackTop>
</template>
