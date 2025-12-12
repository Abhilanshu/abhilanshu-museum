import { Canvas } from '@react-three/fiber'
import { Scene } from './components/World/Scene'
import { Suspense } from 'react'
import { KeyboardControls } from '@react-three/drei'
import { Overlay } from './components/UI/Overlay'
import { CustomCursor } from './components/UI/CustomCursor'
import { Intro } from './components/UI/Intro'

function App() {
  const map = [
    { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
    { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
    { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
    { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
    { name: 'jump', keys: ['Space'] },
  ]

  return (
    <>
      <KeyboardControls map={map}>
        <Canvas
          shadows
          camera={{ position: [0, 2, 10], fov: 60, far: 200 }}
          style={{ width: '100vw', height: '100vh', background: '#050505' }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </KeyboardControls>

      {/* UI Overlay Logic */}
      <Overlay />
      <CustomCursor />
      <Intro />

      {/* Background Audio */}
      <audio id="ambient-audio" loop>
        <source src="/ambient.mp3" type="audio/mpeg" />
      </audio>

      {/* Persistent Title */}
      <div style={{ position: 'absolute', top: 20, left: 20, pointerEvents: 'none', zIndex: 10 }}>
        <h1 style={{ color: 'white', textTransform: 'uppercase', letterSpacing: '4px', fontFamily: 'monospace', fontSize: '1.2rem' }}>
          Antigravity Museum
        </h1>
      </div>
    </>
  )
}

export default App
