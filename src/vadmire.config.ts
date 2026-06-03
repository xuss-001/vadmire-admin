import type { VAdmireConfig, PageTransition } from './types';
import type { ColorType } from './utils';

// different scene color
export const sceneColorMap: Record<ColorType, string> = {
  primary: '#03a9f4',
  info: '#687FFF',
  success: '#61D132',
  warning: '#FFA500',
  error: '#FF4838',
};

// page switch transition options
interface PageTransitionOption {
  label: string;
  value: PageTransition;
}

export const PAGE_TRANSITIONS: PageTransitionOption[] = [
  { label: '消退', value: 'fade' },
  { label: '滑动消退', value: 'fade-slide' },
  { label: '向下滑动消退', value: 'fade-bottom' },
  { label: '向上滑动消退', value: 'fade-top' },
  { label: '放大消退', value: 'fade-scale' },
  { label: '缩放消退', value: 'zoom-fade' },
  { label: '缩放弹出', value: 'zoom-out' },
];

// default vadmireConfigStore initial config
export function defaultVAdmireConfig(): VAdmireConfig {
  return {
    name: 'VAdmire Admin',
    themeMode: 'LIGHT',
    layoutMode: 'SIDER_MENU',
    primaryColor: sceneColorMap.primary,
    isScaleDrawer: false,
    isCollapsedSider: false,
    headerHeight: 52,
    footerHeight: 52,
    siderWidth: 220,
    tabBarHeight: 40,
    isCollapsedSiderWidth: 60,
    pageTransition: 'fade',
    fixedTabBar: false,
    isVisibleTabBar: true,
    isVisibleFooter: true,
    isOpenDeployReload: true,
    defaultLocales: 'zh_CN',
  };
}
