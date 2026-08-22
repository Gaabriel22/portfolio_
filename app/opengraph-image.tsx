import { ImageResponse } from 'next/og'

export const alt = 'Gabriel Amaral, Desenvolvedor Full Stack'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'stretch',
        background: '#0b0d10',
        color: '#f5f3ee',
        display: 'flex',
        fontFamily: 'Arial, sans-serif',
        height: '100%',
        padding: '72px',
        position: 'relative',
        width: '100%',
      }}
    >
      <div
        style={{
          border: '1px solid #303741',
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px',
          position: 'relative',
        }}
      >
        <div
          style={{
            color: '#65a9ff',
            display: 'flex',
            fontFamily: 'monospace',
            fontSize: 22,
            letterSpacing: 3,
            textTransform: 'uppercase',
          }}
        >
          Aplicações · APIs · Automações
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 1,
            }}
          >
            Gabriel Amaral
          </div>
          <div
            style={{
              color: '#b8c0cc',
              display: 'flex',
              fontSize: 34,
              lineHeight: 1.25,
            }}
          >
            Desenvolvedor Full Stack
          </div>
        </div>

        <div
          style={{
            alignItems: 'center',
            display: 'flex',
            fontFamily: 'monospace',
            fontSize: 20,
            justifyContent: 'space-between',
          }}
        >
          <span>Next.js · NestJS · Integrações · IA</span>
          <span style={{ color: '#65a9ff' }}>gabrielamaral.vercel.app</span>
        </div>

        <div
          style={{
            background: '#65a9ff',
            height: 2,
            left: 0,
            position: 'absolute',
            top: 150,
            width: 120,
          }}
        />
        <div
          style={{
            border: '2px solid #65a9ff',
            borderRadius: 999,
            height: 16,
            left: 112,
            position: 'absolute',
            top: 143,
            width: 16,
          }}
        />
      </div>
    </div>,
    size,
  )
}
