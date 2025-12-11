// theme.service.ts
import { Injectable } from '@angular/core';

export type ThemeName = 'fed' | 'patriotic' | 'dark' | 'light' | 'modern';
const STORAGE_KEY = 'app_theme_v2';

const themes: Record<ThemeName, Record<string, string>> = {
  fed: {
    '--color-bg': '#e9f2fb',
    '--color-surface': '#ffffff',
    '--color-text': '#0f2a44',
    '--color-primary': '#0071BC',
    '--color-accent': '#D0342C',
    '--color-muted': '#6b7c93'
  },
  patriotic: {
    '--color-bg': '#ffffff',
    '--color-surface': '#fbfbfd',
    '--color-text': '#071737',
    '--color-primary': '#1F3A93',
    '--color-accent': '#B22234',
    '--color-muted': '#6b7c93'
  },
  dark: {
    '--color-bg': '#071022',
    '--color-surface': '#0b1624',
    '--color-text': '#e6eef6',
    '--color-primary': '#3b82f6',
    '--color-accent': '#ef4444',
    '--color-muted': '#9aa6b2'
  },
  light: {
    '--color-bg': '#fdfefe',
    '--color-surface': '#ffffff',
    '--color-text': '#071737',
    '--color-primary': '#0071BC',
    '--color-accent': '#D0342C',
    '--color-muted': '#6b7c93'
  },
  modern: {
    '--color-bg': '#f6fbfb',
    '--color-surface': '#ffffff',
    '--color-text': '#0b1720',
    '--color-primary': '#0ea5a4',
    '--color-accent': '#ff7a59',
    '--color-muted': '#6b7c93'
  }
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private active: ThemeName = 'fed';

  constructor() {
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeName | null;
    if (stored && themes[stored]) this.applyTheme(stored);
    else this.applyTheme(this.active);
  }

  get available(): ThemeName[] { return Object.keys(themes) as ThemeName[]; }
  get activeTheme(): ThemeName { return this.active; }

  setTheme(name: ThemeName) {
    if (!themes[name]) return;
    localStorage.setItem(STORAGE_KEY, name);
    this.applyTheme(name);
  }

  private applyTheme(name: ThemeName) {
    this.active = name;
    const root = document.documentElement;
    const theme = themes[name];
    Object.keys(theme).forEach(k => root.style.setProperty(k, theme[k]));
    // also set CSS-classes for theme-specific micro tweaks if you want
    root.classList.remove(...Object.keys(themes));
    root.classList.add(`theme-${name}`);
  }
}
