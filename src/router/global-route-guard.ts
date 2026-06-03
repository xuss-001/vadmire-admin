import { Store } from 'pinia';
import { NavigationGuardNext, RouteLocationNormalized, Router, VAdmireRoute } from 'vue-router';
import { useCommonType, useDeepClone } from '@flypeng/tool/browser';

import { RouteMenuStore, useRouteMenuStore } from '~/store';
import { ASYNC_ROUTES, CONSTANT_ROUTES, MATCH_404_ROUTES } from './modules';
import { getSystemAccountInfo, getSystemAccountAsyncRoutes } from '~/requests';
import { AUTH_TOKEN, WHITE_ROUTE_LIST, HANDLE_ROUTE_FORM, LOGIN_ROUTE_NAME, SYSTEM_HOME_ROUTE_NAME } from '~/common';
import {
  filterRoutes,
  vadmireRouteToRouteRecordRaw,
  generateSystemMenu,
  mountRoute,
  transform,
  sortSystemMenu,
} from './utils';

export const routeGenerateMenuProcess = async (
  routerInstance: Router,
  routeMenuStore: Store<'routeMenuStore', RouteMenuStore, {}, {}>,
) => {
  // 1. get account info
  const { data: systemAccountInfo } = await getSystemAccountInfo();
  const permissions: string[] = systemAccountInfo.permissions || [];

  // 2. filter VAdmireRoute async route
  let filterAsyncRoutes: VAdmireRoute[] = [];
  if (HANDLE_ROUTE_FORM === 'WEB') {
    const asyncRoutes = useDeepClone(ASYNC_ROUTES);
    filterAsyncRoutes = filterRoutes(asyncRoutes, permissions);
  } else if (HANDLE_ROUTE_FORM === 'SERVER') {
    filterAsyncRoutes = await (await getSystemAccountAsyncRoutes()).data;
  }

  // 3. transform route list of VAdmireRoute[] to route of RouteRecordRaw[]
  const vrouterAsyncRoutes = vadmireRouteToRouteRecordRaw(filterAsyncRoutes);
  const vrouterConstantRoutes = vadmireRouteToRouteRecordRaw(CONSTANT_ROUTES);

  // 4. generate menu
  const vadmireMenu = sortSystemMenu(generateSystemMenu([...CONSTANT_ROUTES, ...filterAsyncRoutes]));

  // 5. mount async route
  vrouterAsyncRoutes.forEach((route) => {
    if (route.meta?.link === 'EXTERNAL_LINK') return;
    mountRoute(route, routerInstance);
  });

  // 6. initial state store
  routeMenuStore.account = systemAccountInfo;
  routeMenuStore.vadmireConstantRoutes = CONSTANT_ROUTES;
  routeMenuStore.vadmireAsyncRoutes = filterAsyncRoutes;
  // @ts-ignore
  routeMenuStore.vadmireMenu = vadmireMenu;
  routeMenuStore.vrouterConstantRoutes = vrouterConstantRoutes;
  routeMenuStore.vrouterAsyncRoutes = vrouterAsyncRoutes;
};

export default async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
  routeInstance: Router,
) => {
  const routeMenuStore = useRouteMenuStore();

  const localAuthToken = sessionStorage.getItem(AUTH_TOKEN);

  if (!useCommonType.isNull(localAuthToken)) {
    if (from.name === LOGIN_ROUTE_NAME && to.name !== LOGIN_ROUTE_NAME) {
      if (!routeMenuStore.isMountedRoute) {
        try {
          await routeGenerateMenuProcess(routeInstance, routeMenuStore);
          routeMenuStore.isMountedRoute = true;
          if (!routeMenuStore.isMountedNotFoundRoute) {
            mountRoute(transform(MATCH_404_ROUTES), routeInstance);
            routeMenuStore.isMountedNotFoundRoute = true;
          }
          next({ path: to.fullPath, replace: true });
          return;
        } catch {
          sessionStorage.removeItem(AUTH_TOKEN);
          next({ name: LOGIN_ROUTE_NAME });
          return;
        }
      }
    } else if (useCommonType.isUndefined(from.name) && to.name !== LOGIN_ROUTE_NAME) {
      if (!routeMenuStore.isMountedRoute) {
        try {
          await routeGenerateMenuProcess(routeInstance, routeMenuStore);
          routeMenuStore.isMountedRoute = true;
          if (!routeMenuStore.isMountedNotFoundRoute) {
            mountRoute(transform(MATCH_404_ROUTES), routeInstance);
            routeMenuStore.isMountedNotFoundRoute = true;
          }
          next({ path: to.fullPath, replace: true });
          return;
        } catch {
          sessionStorage.removeItem(AUTH_TOKEN);
          next({ name: LOGIN_ROUTE_NAME });
          return;
        }
      }
    } else if (to.name === LOGIN_ROUTE_NAME) {
      next({ name: SYSTEM_HOME_ROUTE_NAME });
      return;
    }

    if (!routeMenuStore.isMountedNotFoundRoute) {
      mountRoute(transform(MATCH_404_ROUTES), routeInstance);
      routeMenuStore.isMountedNotFoundRoute = true;
    }

    next();
  } else {
    const isAccess = WHITE_ROUTE_LIST.includes(to.name as string);
    isAccess ? next() : next({ name: LOGIN_ROUTE_NAME });
  }
};
