function expandHex(hex: string) {
  const normalized = hex.replace('#', '')

  if (!/^[\da-f]{3}([\da-f]{3})?$/i.test(normalized)) {
    throw new Error(`Invalid hex color: ${hex}`)
  }

  return normalized.length === 3
    ? normalized
        .split('')
        .map((character) => character.repeat(2))
        .join('')
    : normalized
}

function channelToLinear(channel: number) {
  const value = channel / 255
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(hex: string) {
  const normalized = expandHex(hex)
  const [red, green, blue] = [0, 2, 4].map((offset) =>
    channelToLinear(Number.parseInt(normalized.slice(offset, offset + 2), 16)),
  )

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

export function contrastRatio(foreground: string, background: string) {
  const lighter = Math.max(
    relativeLuminance(foreground),
    relativeLuminance(background),
  )
  const darker = Math.min(
    relativeLuminance(foreground),
    relativeLuminance(background),
  )

  return (lighter + 0.05) / (darker + 0.05)
}
