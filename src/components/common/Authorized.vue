<script setup lang="ts">
import { computed } from 'vue';
import { AuthorizedProps } from '~/types';
import { hasAllPermissions } from '~/utils';

defineOptions({ name: 'Authorize' });
const props = defineProps<AuthorizedProps>();

const routeMenuStore = useRouteMenuStore();
const { account } = storeToRefs(routeMenuStore);

const isHavePermission = computed(() => {
  return hasAllPermissions(account.value.permissions, props.permission);
});
</script>

<template>
  <slot v-if="isHavePermission" />
</template>
