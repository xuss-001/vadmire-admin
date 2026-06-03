import { computed } from 'vue';
import { hasAllPermissions } from '~/utils';

export const usePermission = (permissionKeys: string | string[]) => {
  const routeMenuStore = useRouteMenuStore();
  const { account } = storeToRefs(routeMenuStore);
  const permissions = Array.isArray(permissionKeys) ? permissionKeys : [permissionKeys];
  const isHavePermission = computed(() => {
    return hasAllPermissions(account.value.permissions, permissions);
  });
  return {
    isHavePermission,
  };
};
