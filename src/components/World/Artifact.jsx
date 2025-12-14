import { useRef, useState, useEffect } from 'react'
import { Text, useGLTF, Billboard } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '../../stores/useGameStore'
import * as THREE from 'three'
import gsap from 'gsap'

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
    const pedestalRef = useRef()
    const artifactRef = useRef()
    const hotspotRef = useRef()

    // Load models
    const model = useGLTF(modelPath)

    // Clone scenes to allow multiple instances
    const scene = model.scene.clone()
    const pedestal = null

    const enterPainting = useGameStore((state) => state.enterPainting)
    const mode = useGameStore((state) => state.mode)
    const setSketchIntensity = useGameStore((state) => state.setSketchIntensity)
    const [hovered, setHover] = useState(false)

    // GSAP Entry Animation
    useEffect(() => {
        if (!group.current) return

        // Rise from below floor
        gsap.fromTo(group.current.position,
            { y: position[1] - 5 },
            { y: position[1], duration: 2, ease: "power3.out", delay: Math.random() * 0.5 }
        )

        // Fade/Scale in
        gsap.fromTo(group.current.scale,
            { x: 0, y: 0, z: 0 },
            { x: 1, y: 1, z: 1, duration: 1.5, ease: "back.out(1.7)", delay: Math.random() * 0.5 }
        )
    }, [position])

    useFrame((state) => {
        if (!group.current) return

        // Hover Effect using Lerp
        if (mode === 'roaming') {
            const targetScale = hovered ? 1.05 : 1
            if (artifactRef.current) {
                artifactRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
            }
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
                    // --- THE "VERT MENTHE" TRANSITION ---

                    // 1. Fade to Sketch (0 -> 1)
                    let obj = { val: 0 }
                    gsap.to(obj, {
                        val: 1,
                        duration: 0.8,
                        ease: "power2.in",
                        onUpdate: () => setSketchIntensity(obj.val),
                        onComplete: () => {
                            // 2. Teleport / Fly (While Screen is Sketchy)
                            enterPainting(id)

                            // 3. Fade back to Reality (1 -> 0) after a delay
                            gsap.to(obj, {
                                val: 0,
                                duration: 1.2,
                                ease: "power2.out",
                                delay: 0.5, // Wait for camera to settle
                                onUpdate: () => setSketchIntensity(obj.val)
                            })
                        }
                    })
                }
            }}
        >
            {/* The Custom Pedestal OR Fallback Cylinder */}
            {pedestal ? (
                <primitive object={pedestal} scale={0.5} position={[0, 0, 0]} />
            ) : (
                <mesh position={[0, 0.5, 0]}>
                    <cylinderGeometry args={[0.5, 0.6, 1, 32]} />
                    <meshStandardMaterial color="#202020" roughness={0.2} metalness={0.8} />
                </mesh>
            )}

            {/* The Artifact Model OR Placeholder */}
            {scene ? (
                <primitive
                    ref={artifactRef}
                    object={scene}
                    scale={scale}
                    position={[0, 1.2 + yOffset, 0]}
                />
            ) : (
                // Holographic Fallback for Missing GLBs
                <mesh ref={artifactRef} position={[0, 1.5 + yOffset, 0]} scale={scale * 0.5}>
                    <dodecahedronGeometry args={[0.8, 0]} />
                    <meshStandardMaterial color="#00ff88" wireframe emissive="#00ff88" emissiveIntensity={0.5} />
                </mesh>
            )}

            {/* Invisible Hitbox for easier clicking */}
            <mesh position={[0, 2, 0]} visible={false}>
                <boxGeometry args={[2, 4, 2]} />
            </mesh>

            {/* PREMIUM HOTSPOT UI */}
            {mode === 'roaming' && (
                <Billboard
                    position={[0, 3.5 + yOffset, 0]} // Float above artifact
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
                            <meshBasicMaterial color={hovered ? "#FFD700" : "rgba(255,255,255,0.6)"} transparent opacity={0.8} />
                        </mesh>
                        {/* Center Dot */}
                        <mesh>
                            <circleGeometry args={[0.08, 32]} />
                            <meshBasicMaterial color={hovered ? "#FFD700" : "white"} />
                        </mesh>
                    </group>
                    {/* Reveal Label ONLY on Hover */}
                    <Text
                        position={[0, 0.4, 0]}
                        fontSize={0.25}
                        color={hovered ? "#FFD700" : "white"}
                        // font="/fonts/Inter-Bold.ttf" // REMOVED to fix crash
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
