import { useRef, useState } from 'react'
import { Text, useGLTF, Billboard } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '../../stores/useGameStore'
import * as THREE from 'three'

export function Artifact({
    id,
    modelPath,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    label = 'Artifact',
    yOffset = 0,
    focusOffset = [0, 0, 3]
}) {
    const group = useRef()
    const hotspotRef = useRef()
    const model = useGLTF(modelPath)
    const enterPainting = useGameStore((state) => state.enterPainting)
    const mode = useGameStore((state) => state.mode)
    const [hovered, setHover] = useState(false)

    const scene = model.scene.clone()

    useFrame((state) => {
        if (!group.current) return

        // Scale effect for the model on hover
        if (mode === 'roaming') {
            const targetScale = hovered ? 1.05 : 1
            group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
        }

        // Animate Hotspot (Pulse)
        if (hotspotRef.current) {
            hotspotRef.current.rotation.z += 0.01
            const scale = hovered ? 1.2 : 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1
            hotspotRef.current.scale.setScalar(scale)
        }
    })

    return (
        <group
            ref={group}
            position={position}
            rotation={rotation}
            onPointerOver={() => mode === 'roaming' && setHover(true)}
            onPointerOut={() => setHover(false)}
            onClick={(e) => {
                e.stopPropagation()
                if (mode === 'roaming') {
                    console.log('Clicked artifact:', id)
                    enterPainting(id)
                }
            }}
        >
            {/* The 3D Model */}
            <primitive
                object={scene}
                scale={scale}
                position={[0, yOffset, 0]}
            />

            {/* Invisible Hitbox */}
            <mesh position={[0, yOffset + 1, 0]} visible={false}>
                <boxGeometry args={[2, 3, 2]} />
            </mesh>

            {/* Podium / Base */}
            <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry args={[0.8, 1, 1, 32]} />
                <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.8} />
            </mesh>

            {/* PREMIUM HOTSPOT UI */}
            {mode === 'roaming' && (
                <Billboard
                    position={[0, yOffset + 2.5, 0]} // Float above
                    follow={true}
                    lockX={false}
                    lockY={false}
                    lockZ={false}
                >
                    {/* Glowing Ring */}
                    <group ref={hotspotRef}>
                        <mesh onClick={(e) => {
                            e.stopPropagation()
                            enterPainting(id)
                        }}>
                            <ringGeometry args={[0.15, 0.18, 32]} />
                            <meshBasicMaterial color={hovered ? "white" : "rgba(255,255,255,0.6)"} transparent opacity={0.8} />
                        </mesh>
                        {/* Center Dot */}
                        <mesh>
                            <circleGeometry args={[0.08, 32]} />
                            <meshBasicMaterial color="white" />
                        </mesh>
                    </group>

                    {/* Reveal Label ONLY on Hover */}
                    <Text
                        position={[0, 0.4, 0]}
                        fontSize={0.25}
                        color="white"
                        anchorX="center"
                        anchorY="bottom"
                        fillOpacity={hovered ? 1 : 0} // Fade in
                    >
                        {label}
                    </Text>
                </Billboard>
            )}
        </group>
    )
}
