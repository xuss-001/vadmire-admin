import { App, DirectiveBinding, watch, ref, computed } from 'vue';
import { hasAllPermissions } from '~/utils';

export default (app: App) => {
  app.directive('permission', {
    mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
      const { account } = storeToRefs(useRouteMenuStore());
      const bindingValue = ref(binding.value);
      (el as any).__permissionBindingValue = bindingValue;

      const permissionList = computed(() =>
        typeof bindingValue.value === 'string' ? [bindingValue.value] : bindingValue.value
      );

      const updatePermission = () => {
        const isHavePermission = hasAllPermissions(account.value.permissions, permissionList.value);
        if (!isHavePermission) {
          el.classList.add('cursor-not-allowed', 'pointer-events-none', 'hidden');
        } else {
          el.classList.remove('cursor-not-allowed', 'pointer-events-none', 'hidden');
        }
      };

      updatePermission();

      const unwatchPermissions = watch(
        () => account.value.permissions,
        () => updatePermission(),
        { deep: true }
      );

      const unwatchBinding = watch(bindingValue, () => updatePermission());

      (el as any).__permissionUnwatch__ = () => {
        unwatchPermissions();
        unwatchBinding();
      };
    },
    updated(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
      if ((el as any).__permissionBindingValue) {
        (el as any).__permissionBindingValue.value = binding.value;
      }
    },
    unmounted(el: HTMLElement) {
      if ((el as any).__permissionUnwatch__) {
        (el as any).__permissionUnwatch__();
      }
    },
  });
};
