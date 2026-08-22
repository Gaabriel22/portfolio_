import { ImageResponse } from 'next/og'

export const size = {
  width: 180,
  height: 180,
}
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        background: '#0b0d10',
        border: '8px solid #65a9ff',
        color: '#f5f3ee',
        display: 'flex',
        fontFamily: 'Arial, sans-serif',
        fontSize: 72,
        fontWeight: 700,
        height: '100%',
        justifyContent: 'center',
        letterSpacing: -5,
        width: '100%',
      }}
    >
      GA
    </div>,
    size,
  )
}
