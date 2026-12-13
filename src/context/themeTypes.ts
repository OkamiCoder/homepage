export type ThemeName = 'obsidian' | 'alabaster' | 'cachy'
export type Language = 'en' | 'ru'

export const THEME_ORDER: readonly ThemeName[] = ['obsidian', 'alabaster', 'cachy'] as const

export const THEME_BG: Record<ThemeName, string> = {
  obsidian: '#0A0B0D',
  alabaster: '#F4F3EF',
  cachy: '#081214',
}

export const THEME_LABELS: Record<ThemeName, string> = {
  obsidian: 'OBSIDIAN',
  alabaster: 'ALABASTER',
  cachy: 'CACHY',
}

export interface Point {
  x: number
  y: number
}

export interface ThemeTransition {
  from: ThemeName
  to: ThemeName
  origin: Point
}
