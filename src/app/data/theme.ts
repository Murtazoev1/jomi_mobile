export type ThemeId = 'blue' | 'orange' | 'cyan' | 'pink';

export interface Theme {
  id: ThemeId;
  name: string;
  season: string;
  emoji: string;
  c1: string; c2: string; c3: string; c4: string;
  primary: string;
  primaryLight: string;
  sidebarFrom: string;
  sidebarTo: string;
  headerFrom: string;
  headerTo: string;
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  navActive: string;
  textPrimary: string;
  textSecondary: string;
}

export const THEMES: Record<ThemeId, Theme> = {
  blue: {
    id:'blue', name:'Классический', season:'Лето', emoji:'☀️',
    c1:'#4F6FFF', c2:'#004BAD', c3:'#1A00A8', c4:'#38B6FF',
    primary:'#1E4FD8', primaryLight:'#6B84E8',
    sidebarFrom:'#0A0A2E', sidebarTo:'#0F2FA8',
    headerFrom:'#1A1A7E', headerTo:'#1E4FD8',
    pageBg:'#f0f4ff', cardBg:'#ffffff', cardBorder:'#e0e7ff',
    navActive:'rgba(255,255,255,0.18)',
    textPrimary:'#1a1a3e', textSecondary:'#64748b',
  },
  orange: {
    id:'orange', name:'Осенняя', season:'Осень', emoji:'🍂',
    c1:'#FFA51F', c2:'#FF5A5A', c3:'#FF3131', c4:'#FF8F4C',
    primary:'#D4580A', primaryLight:'#FFA51F',
    sidebarFrom:'#2a0a00', sidebarTo:'#8a2500',
    headerFrom:'#8a2500', headerTo:'#D4580A',
    pageBg:'#fff8f0', cardBg:'#fffaf5', cardBorder:'#ffe0c0',
    navActive:'rgba(255,165,31,0.25)',
    textPrimary:'#2a0a00', textSecondary:'#7a4020',
  },
  cyan: {
    id:'cyan', name:'Зимняя', season:'Зима', emoji:'❄️',
    c1:'#38BDF8', c2:'#2080FF', c3:'#2050FF', c4:'#60A5FA',
    primary:'#0096C7', primaryLight:'#38BDF8',
    sidebarFrom:'#001a3e', sidebarTo:'#003a8e',
    headerFrom:'#001a3e', headerTo:'#0096C7',
    pageBg:'#f0faff', cardBg:'#f8fdff', cardBorder:'#bae6fd',
    navActive:'rgba(56,189,248,0.22)',
    textPrimary:'#001a3e', textSecondary:'#1e5080',
  },
  pink: {
    id:'pink', name:'Весенняя', season:'Весна', emoji:'🌸',
    c1:'#FFC4EA', c2:'#FFADAD', c3:'#4CA726', c4:'#98E27A',
    primary:'#4CA726', primaryLight:'#98E27A',
    sidebarFrom:'#0a1a00', sidebarTo:'#2d5a00',
    headerFrom:'#1a3a00', headerTo:'#4CA726',
    pageBg:'#f5fff0', cardBg:'#f9fff5', cardBorder:'#c8f0c0',
    navActive:'rgba(76,167,38,0.25)',
    textPrimary:'#0a1a00', textSecondary:'#2d5a00',
  },
};

const KEY = 'jomi_theme';

export const getTheme = (): Theme => {
  const id = (localStorage.getItem(KEY) as ThemeId) || 'blue';
  return THEMES[id] || THEMES.blue;
};

export const setTheme = (id: ThemeId) => {
  localStorage.setItem(KEY, id);
  applyThemeCSSVars(THEMES[id]);
  window.dispatchEvent(new CustomEvent('jomi-theme-change'));
};

// Apply theme as CSS variables on :root — this is the RELIABLE way
// All components just use var(--jomi-primary) etc without needing React hooks
export const applyThemeCSSVars = (theme: Theme) => {
  const root = document.documentElement;
  root.style.setProperty('--jomi-primary', theme.primary);
  root.style.setProperty('--jomi-primary-light', theme.primaryLight);
  root.style.setProperty('--jomi-page-bg', theme.pageBg);
  root.style.setProperty('--jomi-card-bg', theme.cardBg);
  root.style.setProperty('--jomi-card-border', theme.cardBorder);
  root.style.setProperty('--jomi-header-from', theme.headerFrom);
  root.style.setProperty('--jomi-header-to', theme.headerTo);
  root.style.setProperty('--jomi-text-primary', theme.textPrimary);
  root.style.setProperty('--jomi-text-secondary', theme.textSecondary);
  root.style.setProperty('--jomi-c1', theme.c1);
  root.style.setProperty('--jomi-c2', theme.c2);
  root.style.setProperty('--jomi-c3', theme.c3);
  root.style.setProperty('--jomi-c4', theme.c4);
};
