import { ImageResponse } from 'next/og'

export const size = {
  width: 64,
  height: 64,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        background: '#0b0d10',
        border: '3px solid #65a9ff',
        color: '#f5f3ee',
        display: 'flex',
        fontFamily: 'Arial, sans-serif',
        fontSize: 26,
        fontWeight: 700,
        height: '100%',
        justifyContent: 'center',
        letterSpacing: -2,
        width: '100%',
      }}
    >
      GA
    </div>,
    size,
  )
}
