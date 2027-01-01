import { useCallback, useEffect, useState } from 'react';

export type MedChampThemeId =
  | 'pastel-light'
  | 'midnight-dark'
  | 'matcha-light'
  | 'slate-focus';

export interface ThemeDefinition {
  id: MedChampThemeId;
  label: string;
  shortLabel: string;
  description: string;
  isDark: boolean;
  swatchBg: string;
  swatchSurface: string;
  swatchAccent: string;
  themeColorMeta: string;
}

export const THEME_STORAGE_KEY = 'medchamp_theme';

export const MEDCHAMP_THEMES: readonly ThemeDefinition[] = [
  {
    id: 'pastel-light',
    label: 'Pastel Light',
    shortLabel: 'Pastel',
    description: 'MedChamp signature airy canvas',
    isDark: false,
    swatchBg: '#F9FAFD',
    swatchSurface: '#FFFFFF',
    swatchAccent: '#4F86E8',
    themeColorMeta: '#4F86E8',
  },
  {
    id: 'midnight-dark',
    label: 'Midnight Dark',
    shortLabel: 'Midnight',
    description: 'MedChamp deep navy night mode',
    isDark: true,
    swatchBg: '#091323',
    swatchSurface: '#10203A',
    swatchAccent: '#7BA8FF',
    themeColorMeta: '#091323',
  },
  {
    id: 'matcha-light',
    label: 'Matcha Calm',
    shortLabel: 'Matcha',
    description: 'Warm paper & botanical sage',
    isDark: false,
    swatchBg: '#F9F7F4',
    swatchSurface: '#FFFFFF',
    swatchAccent: '#42623C',
    themeColorMeta: '#42623C',
  },
  {
    id: 'slate-focus',
    label: 'Deep Focus',
    shortLabel: 'Slate',
    description: 'Deep clinical slate & cyan',
    isDark: true,
    swatchBg: '#0D1520',
    swatchSurface: '#152232',
    swatchAccent: '#38BDF8',
    themeColorMeta: '#0D1520',
  },
] as const;

export const THEME_MAP: Record<MedChampThemeId, ThemeDefinition> = {
  'pastel-light': MEDCHAMP_THEMES[0],
  'midnight-dark': MEDCHAMP_THEMES[1],
  'matcha-light': MEDCHAMP_THEMES[2],
  'slate-focus': MEDCHAMP_THEMES[3],
};

export function isValidMedChampTheme(value: unknown): value is MedChampThemeId {
  return (
    value === 'pastel-light' ||
    value === 'midnight-dark' ||
    value === 'matcha-light' ||
    value === 'slate-focus'
  );
}

export function isDarkTheme(theme: MedChampThemeId): boolean {
  return THEME_MAP[theme].isDark;
}

export function readStoredTheme(fallbackLegacyMode?: 'light' | 'dark'): MedChampThemeId {
  if (typeof window === 'undefined') {
    return fallbackLegacyMode === 'dark' ? 'midnight-dark' : 'pastel-light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidMedChampTheme(stored)) {
      return stored;
    }
    // Seamless fallback to legacy binary preference so existing dark-mode users keep dark mode
    if (fallbackLegacyMode === 'dark') {
      return 'midnight-dark';
    }
    const rawPrefs = window.localStorage.getItem('medchamp_v2_prefs_v1');
    if (rawPrefs) {
      const parsed = JSON.parse(rawPrefs) as { theme?: string };
      if (parsed?.theme === 'dark') return 'midnight-dark';
    }
  } catch {
    // Ignore storage access failures
  }
  return 'pastel-light';
}

export function applyThemeToDocument(theme: MedChampThemeId): void {
  if (typeof document === 'undefined') return;
  const def = THEME_MAP[theme];
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  if (def.isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', def.themeColorMeta);
  }
}

export function useTheme(fallbackLegacyMode?: 'light' | 'dark') {
  const [theme, setThemeState] = useState<MedChampThemeId>(() =>
    readStoredTheme(fallbackLegacyMode)
  );

  useEffect(() => {
    applyThemeToDocument(theme);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ignore restricted storage environments
      }
    }
  }, [theme]);

  const setTheme = useCallback((next: MedChampThemeId) => {
    setThemeState(next);
  }, []);

  const toggleLightDark = useCallback(() => {
    setThemeState((current) =>
      THEME_MAP[current].isDark ? 'pastel-light' : 'midnight-dark'
    );
  }, []);

  const themeDef = THEME_MAP[theme];

  return {
    theme,
    themeDef,
    isDark: themeDef.isDark,
    themes: MEDCHAMP_THEMES,
    setTheme,
    toggleLightDark,
  };
}
