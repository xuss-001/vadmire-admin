import { VAdmireRoute } from 'vue-router';
import { hasAnyPermission } from '~/utils';

const filter = (routes: VAdmireRoute[], permissions: string[]) => {
  const newRoutes: VAdmireRoute[] = [];
  routes.forEach((route) => {
    if (route.children && route.children.length > 0) {
      route.children = filter(route.children, permissions);
    }
    const routePermissions = route.meta?.permissions || [];
    const isHavePermission = routePermissions.length === 0 || hasAnyPermission(permissions, routePermissions);
    if (isHavePermission) {
      newRoutes.push(route);
    }
  });
  return newRoutes;
};

/**
 * 根据用户权限过滤路由，权限判定逻辑见 `~/utils/permission.ts`
 * @param routes - 待过滤的路由列表
 * @param permissions - 用户拥有的权限列表
 * @returns 过滤后的路由列表
 */
export const filterRoutes = (routes: VAdmireRoute[], permissions: string[]) => {
  const filteredRoutes = filter(routes, permissions);
  return filteredRoutes;
};
