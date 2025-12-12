import { useGLTF, Environment, Sparkles, MeshReflectorMaterial, CameraShake, SpotLight } from '@react-three/drei'
import { EffectComposer, Noise, Vignette } from '@react-three/postprocessing'
import { Player } from '../Player/Player'
import { Artifact } from './Artifact'
import { CameraController } from './CameraController'

export function Scene() {
    const { scene: museum } = useGLTF('/models/vr_tour.glb')

    return (
        <>
            <color attach="background" args={['#050510']} />
            <fog attach="fog" args={['#050510', 5, 100]} />

            {/* Atmospheric Particles (Gold for Magic) */}
            <Sparkles
                count={100}
                scale={20}
                size={2}
                speed={0.4}
                opacity={0.5}
                color="#FFD700"
                position={[0, 5, 0]}
            />

            {/* Cinematic Lighting: Orange/Blue Contrast */}
            <ambientLight intensity={0.6} color="#4444ff" /> {/* Cool Shadows */}
            <pointLight position={[0, 12, 0]} intensity={0.5} color="#ffffff" />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#ffaa44" /> {/* Warm Sun */}

            {/* Museum Model - VR Tour Hintze Hall */}
            <primitive object={museum} scale={1} position={[0, 0, 0]} />

            {/* REFLECTIVE FLOOR REMOVED FOR PERFORMANCE AND INTEGRATION 
                The new surface model likely has its own floor.
            */}

            <Player />
            <CameraController />

            {/* --- Artifacts (LAYOUT: Grand Hall - Safe Center Aisle +/- 6) --- */}

            {/* START: Venus (Entrance Center) */}
            <Artifact
                id="venus"
                modelPath="/models/venus.glb"
                position={[0, 0, 30]} // y=0 to fix floating
                label="Venus"
                scale={0.05}
                yOffset={0} // Removed offset
            />
            {/* Volumetric GOD RAY on Venus */}
            <SpotLight
                position={[0, 15, 25]}
                target-position={[0, 0, 30]}
                penumbra={0.5}
                radiusTop={0.4}
                radiusBottom={40}
                distance={40}
                angle={0.45}
                attenuation={20}
                anglePower={5}
                intensity={10}
                opacity={0.5}
                color={'#fffedb'}
                volumetric
                debug={false}
            />

            {/* ROW 1: Egyptian Classics (Z=22) */}
            <Artifact
                id="thutmose"
                modelPath="/models/thutmose.glb"
                position={[-6, 0, 22]}
                rotation={[0, Math.PI / 2, 0]}
                label="Thutmose"
                scale={0.5}
                yOffset={0.8}
            />
            <Artifact
                id="jaguar"
                modelPath="/models/jaguar_2.glb"
                position={[6, 0, 22]}
                rotation={[0, -Math.PI / 2, 0]}
                label="Jaguar"
                scale={1.5}
                yOffset={0.5}
            />

            {/* ROW 2: New Egyptian (Z=15) */}
            <Artifact
                id="pharaoh"
                modelPath="/models/pharaoh.glb"
                position={[-6, 0, 15]}
                rotation={[0, Math.PI / 2, 0]}
                label="Pharaoh"
                scale={0.5}
                yOffset={0}
            />
            <Artifact
                id="cat"
                modelPath="/models/cat.glb"
                position={[6, 0, 15]}
                rotation={[0, -Math.PI / 2, 0]}
                label="Egyptian Cat"
                scale={0.05}
                yOffset={0.5}
            />

            {/* ROW 3: Relics (Z=8) */}
            <Artifact
                id="ankh"
                modelPath="/models/ankh.glb"
                position={[-6, 0, 8]}
                rotation={[0, Math.PI / 2, 0]}
                label="Ankh"
                scale={0.5} // Normalized Size
                yOffset={0.8}
            />
            <Artifact
                id="cross"
                modelPath="/models/cross.glb"
                position={[6, 0, 8]}
                rotation={[0, -Math.PI / 2, 0]}
                label="Relic Cross"
                scale={0.5}
                yOffset={0}
            />

            {/* CENTERPIECE: Maa Durga (Z=0) */}
            <Artifact
                id="durga"
                modelPath="/models/durga.glb"
                position={[0, 0, 0]}
                rotation={[0, 0, 0]}
                label="Maa Durga"
                scale={1.5}
                yOffset={0}
            />
            <SpotLight position={[0, 15, 0]} target-position={[0, 0, 0]} penumbra={0.5} angle={0.3} intensity={5} color={'#ffaa00'} volumetric distance={30} opacity={0.3} />

            {/* ROW 4: Power & Peace (Z=-8) */}
            <Artifact
                id="lion"
                modelPath="/models/lion_serpent.glb"
                position={[-6, 0, -8]}
                rotation={[0, Math.PI / 4, 0]}
                label="Lion & Serpent"
                scale={2}
                yOffset={0}
            />
            <Artifact
                id="buddha"
                modelPath="/models/buddha.glb"
                position={[6, 0, -8]}
                rotation={[0, -Math.PI / 4, 0]}
                label="Buddha"
                scale={1.0}
                yOffset={0}
            />

            {/* END: Pieta (Grand Finale) */}
            <Artifact
                id="pieta"
                modelPath="/models/pieta.glb"
                position={[0, 0, -10]}
                rotation={[0, 0, 0]}
                label="The Pieta"
                scale={1.5}
                yOffset={0}
            />
            {/* Volumetric GOD RAY on Pieta */}
            <SpotLight
                position={[0, 15, -15]}
                target-position={[0, 0, -10]}
                penumbra={0.5}
                radiusTop={0.4}
                radiusBottom={40}
                distance={40}
                angle={0.45}
                attenuation={20}
                anglePower={5}
                intensity={8}
                opacity={0.4}
                color={'#fffedb'}
                volumetric
                debug={false}
            />
            {/* Handheld Camera - Safe Mode */}
            <CameraShake
                maxYaw={0.01}
                maxPitch={0.01}
                maxRoll={0.01}
                yawFrequency={0.05}
                pitchFrequency={0.05}
                rollFrequency={0.05}
                intensity={0.1}
                decay={false}
                decayRate={0.65}
            />

            <Environment preset="city" />

            {/* Post Processing: Clean, Sharp, No Blur */}
            <EffectComposer disableNormalPass>
                <Noise opacity={0.02} />
                <Noise opacity={0.02} />
                {/* Vignette removed as per user request */}
            </EffectComposer>
        </>
    )
}
