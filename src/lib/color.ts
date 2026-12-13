export interface Rgb {
  r: number
  g: number
  b: number
}

const HEX_PATTERN = /^#?(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/

export function isHexColor(value: string): boolean {
  return HEX_PATTERN.test(value.trim())
}

/** '#34d399' or '34d399' → { r: 52, g: 211, b: 153 }. Returns null for invalid input. */
export function hexToRgb(hex: string): Rgb | null {
  const raw = hex.trim().replace(/^#/, '')
  if (!HEX_PATTERN.test(hex)) {
    return null
  }
  const full = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw
  const n = Number.parseInt(full, 16)
  return { r: (n >> 16) & 0xff, g: (n >> 8) & 0xff, b: n & 0xff }
}

export function rgbToString({ r, g, b }: Rgb): string {
  return `rgb(${r}, ${g}, ${b})`
}

export function randomHex(): string {
  const n = Math.floor(Math.random() * 0xffffff)
  return `#${n.toString(16).padStart(6, '0').toUpperCase()}`
}

/** The literal 24-bit ANSI escape string ColorExtract prints, e.g. \x1b[38;2;52;211;153m */
export function ansiForeground({ r, g, b }: Rgb): string {
  return `\\033[38;2;${r};${g};${b}m`
}
