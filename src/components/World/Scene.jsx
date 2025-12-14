import { useGLTF, Environment, Sparkles, MeshReflectorMaterial, CameraShake, SpotLight, PointerLockControls } from '@react-three/drei'
import { EffectComposer, Noise, Vignette } from '@react-three/postprocessing'
import React from 'react'
import { Player } from '../Player/Player'
import { Artifact } from './Artifact'
import { CameraController } from './CameraController'
import { DebugBox } from './DebugBox'
import { useGameStore } from '../../stores/useGameStore'
import { SketchEffect } from '../Effects/SketchEffect'
import { Painting } from './Painting' // [FIXED] Import at top

export function Scene() {
    const intro = useGameStore((state) => state.intro)
    const sketchIntensity = useGameStore((state) => state.sketchIntensity)

    return (
        <>
            {!intro && <PointerLockControls selector="#canvas-container" />}

            {/* LIGHTING: Art Gallery Style */}
            <ambientLight intensity={0.8} color="#ffffff" />
            <hemisphereLight skyColor="#ffffff" groundColor="#ffccaa" intensity={0.6} />
            <pointLight position={[-15, 10, 0]} intensity={2} color="#ff0055" distance={50} />
            <pointLight position={[15, 10, 0]} intensity={2} color="#0088ff" distance={50} />
            <directionalLight
                position={[5, 15, 5]}
                intensity={1}
                color="#ffeecc"
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-bias={-0.0001}
            />

            <group position={[0, -1, 0]}>
                <MuseumHall />
                <ArtifactsGroup />
                <Player />
            </group>

            {/* Cinematic Post-Processing */}
            <EffectComposer>
                <SketchEffect intensity={sketchIntensity} />
                <Noise opacity={0.05} />
                <Vignette eskil={false} offset={0.1} darkness={0.3} />
            </EffectComposer>

            {/* Environment */}
            <Sparkles count={50} scale={12} size={2} speed={0.4} opacity={0.5} />
            <Environment preset="city" />

            {/* <DebugBox /> */}

            {/* Camera Manager */}
            <CameraController />
        </>
    )
}

function MuseumHall() {
    const { scene } = useGLTF('/models/new_hall.glb')
    return <primitive object={scene} scale={1} position={[0, -1, 0]} receiveShadow />
}

// [UPDATED] The Grand Hall Layout (11 Artifacts + Paintings)
function ArtifactsGroup() {
    return (
        <>
            {/* --- CENTER PATH (The Wisdom Axis) --- */}

            {/* 1. START: The Guardians */}
            <React.Suspense fallback={null}>
                <group position={[0, 0, -8]}>
                    <SpotLight position={[0, 8, 2]} angle={0.5} penumbra={0.5} intensity={6} color="#ffffff" distance={20} />
                    <Artifact id="statuary" modelPath="/models/statuary.glb" label="The Guardians" scale={0.2} />
                </group>
            </React.Suspense>

            {/* 2. MID: Buddha */}
            <React.Suspense fallback={null}>
                <group position={[0, 0, -18]}>
                    <SpotLight position={[0, 8, 2]} angle={0.5} penumbra={0.5} intensity={8} color="#ffaa55" distance={20} />
                    <Artifact id="buddha" modelPath="/models/buddha.glb" label="Sakyamuni" scale={0.25} />
                </group>
            </React.Suspense>

            {/* 3. END: Maa Durga (Grand Centerpiece) */}
            <React.Suspense fallback={null}>
                <group position={[0, 0, -32]}>
                    <SpotLight position={[0, 15, 10]} angle={0.6} penumbra={0.4} intensity={15} color="#ffcc00" distance={40} />
                    <Artifact id="durga" modelPath="/models/durga.glb" label="Maa Durga" scale={0.25} />
                </group>
            </React.Suspense>


            {/* --- LEFT WING (The Ancients / Egypt) --- */}

            {/* 4. Bastet */}
            <React.Suspense fallback={null}>
                <group position={[-6, 0, -8]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#ffaa00" />
                    <Artifact id="cat" modelPath="/models/cat.glb" label="Bastet" scale={0.2} rotation={[0, Math.PI / 6, 0]} />
                </group>
            </React.Suspense>

            {/* 5. Pharaoh */}
            <React.Suspense fallback={null}>
                <group position={[-6, 0, -16]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#ffaa00" />
                    <Artifact id="pharaoh" modelPath="/models/pharaoh.glb" label="Ramesses" scale={0.2} rotation={[0, Math.PI / 8, 0]} />
                </group>
            </React.Suspense>

            {/* 6. Thutmose */}
            <React.Suspense fallback={null}>
                <group position={[-6, 0, -24]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#ffaa00" />
                    <Artifact id="thutmose" modelPath="/models/thutmose.glb" label="Thutmose" scale={0.2} rotation={[0, Math.PI / 8, 0]} />
                </group>
            </React.Suspense>

            {/* 7. Ankh */}
            <React.Suspense fallback={null}>
                <group position={[-6, 0, -32]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#00ffff" />
                    <Artifact id="ankh" modelPath="/models/ankh.glb" label="Ankh" scale={0.2} rotation={[0, Math.PI / 4, 0]} />
                </group>
            </React.Suspense>


            {/* --- RIGHT WING (The Classics / Divine) --- */}

            {/* 8. Pieta */}
            <React.Suspense fallback={null}>
                <group position={[6, 0, -8]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#88aaff" />
                    <Artifact id="pieta" modelPath="/models/pieta.glb" label="The Pieta" scale={0.2} rotation={[0, -Math.PI / 6, 0]} />
                </group>
            </React.Suspense>

            {/* 9. Venus */}
            <React.Suspense fallback={null}>
                <group position={[6, 0, -16]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#ccaaff" />
                    <Artifact id="venus" modelPath="/models/venus.glb" label="Venus" scale={0.15} rotation={[0, -Math.PI / 8, 0]} />
                </group>
            </React.Suspense>

            {/* 10. Angel */}
            <React.Suspense fallback={null}>
                <group position={[6, 0, -24]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#ffffff" />
                    <Artifact id="angel" modelPath="/models/angel.glb" label="Seraph" scale={0.05} rotation={[0, -Math.PI / 8, 0]} />
                </group>
            </React.Suspense>

            {/* 11. Cross */}
            <React.Suspense fallback={null}>
                <group position={[6, 0, -32]}>
                    <SpotLight position={[0, 6, 2]} angle={0.4} intensity={4} color="#ff0000" />
                    <Artifact id="cross" modelPath="/models/cross.glb" label="Relic" scale={0.2} rotation={[0, -Math.PI / 4, 0]} />
                </group>
            </React.Suspense>


            {/* --- PAINTINGS (Walls) --- */}
            <PaintingGroup />

        </>
    )
}

function PaintingGroup() {
    return (
        <>
            {/* Left Wall Paintings */}
            <Painting id="painting_1" position={[-12, 4, -8]} rotation={[0, Math.PI / 2, 0]} color="#8B4513" label="Renaissance" />
            <Painting id="painting_2" position={[-12, 4, -18]} rotation={[0, Math.PI / 2, 0]} color="#556B2F" label="Landscape" />

            {/* Right Wall Paintings */}
            <Painting id="painting_3" position={[12, 4, -8]} rotation={[0, -Math.PI / 2, 0]} color="#483D8B" label="Abstract" />
            <Painting id="painting_4" position={[12, 4, -18]} rotation={[0, -Math.PI / 2, 0]} color="#800000" label="Portrait" />
        </>
    )
}
