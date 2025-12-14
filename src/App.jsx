import { Canvas } from '@react-three/fiber'
import { Scene } from './components/World/Scene'
import { Suspense } from 'react'
import { KeyboardControls, Loader } from '@react-three/drei'
import { Overlay } from './components/UI/Overlay'
import { CustomCursor } from './components/UI/CustomCursor'
import { Intro } from './components/UI/Intro'
import { ErrorBoundary } from './components/UI/ErrorBoundary'

function App() {
  const map = [
    { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
    { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
    { name: 'left', keys: ['ArrowRight', 'd', 'D'] }, // Swapped for user
    { name: 'right', keys: ['ArrowLeft', 'a', 'A'] }, // Swapped for user
    { name: 'jump', keys: ['Space'] },
  ]

  return (
    <ErrorBoundary>
      <KeyboardControls map={map}>
        <Canvas
          shadows // Enabled for "little bit of shadow"
          dpr={[1, 1.5]}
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
      {/* Persistent Title - HIDDEN PER USER REQUEST */}
      {/* <div style={{ position: 'absolute', top: 20, left: 20, pointerEvents: 'none', zIndex: 10001 }}>
        <h1 style={{ color: 'white', textTransform: 'uppercase', letterSpacing: '4px', fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', margin: 0 }}>
          ABHILANSHU MUSEUM
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', letterSpacing: '2px', marginTop: '5px' }}>
          EST. 2025
        </p>
      </div> */}
      {/* Loader Removed to fix lag - Intro handles preloading */}
      {/* <Loader /> */}
    </ErrorBoundary>
  )
}

export default App
