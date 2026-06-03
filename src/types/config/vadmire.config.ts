export type ThemeMode = 'LIGHT' | 'DARK';
export type LayoutMode = 'TOP_MENU' | 'SIDER_MENU' | 'SIDER_MIX_MENU';
export type HandleRouteForm = 'WEB' | 'SERVER';
export type Locales = 'zh_CN' | 'en_US' | 'ko_KR';

export const PAGE_TRANSITIONS = [
  { label: '消退', value: 'fade' },
  { label: '滑动消退', value: 'fade-slide' },
  { label: '向下滑动消退', value: 'fade-bottom' },
  { label: '向上滑动消退', value: 'fade-top' },
  { label: '放大消退', value: 'fade-scale' },
  { label: '缩放消退', value: 'zoom-fade' },
  { label: '缩放弹出', value: 'zoom-out' },
] as const;

export type PageTransition = typeof PAGE_TRANSITIONS[number]['value'];

export interface VAdmireConfig {
  name: string;
  themeMode: ThemeMode;
  layoutMode: LayoutMode;
  primaryColor: string;
  isScaleDrawer: boolean;
  isCollapsedSider: boolean;
  headerHeight: number;
  footerHeight: number;
  siderWidth: number;
  tabBarHeight: number;
  isCollapsedSiderWidth: number;
  pageTransition: PageTransition;
  fixedTabBar: boolean;
  isVisibleTabBar: boolean;
  isVisibleFooter: boolean;
  isOpenDeployReload: boolean;
  defaultLocales: Locales;
}
