<script setup lang="ts">
import { AuthorizedProps } from '~/types';

defineOptions({ name: 'Authorize' });
const props = defineProps<AuthorizedProps>();

const { isHavePermission } = usePermission(props.permission);
</script>

<template>
  <slot v-if="isHavePermission" />
</template>
