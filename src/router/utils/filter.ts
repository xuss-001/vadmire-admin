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
 * filter routes
 * @param routes
 * @param permissions
 * @returns
 */
export const filterRoutes = (routes: VAdmireRoute[], permissions: string[]) => {
  const filteredRoutes = filter(routes, permissions);
  return filteredRoutes;
};
