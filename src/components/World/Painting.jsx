import { useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useGameStore } from '../../stores/useGameStore'
import gsap from 'gsap'

export function Painting({
    id,
    position,
    rotation = [0, 0, 0],
    color = "#444444",
    label = "Art"
}) {
    const enterPainting = useGameStore((state) => state.enterPainting)
    const setSketchIntensity = useGameStore((state) => state.setSketchIntensity)
    const mode = useGameStore((state) => state.mode)
    const [hovered, setHover] = useState(false)

    return (
        <group position={position} rotation={rotation}>
            {/* FRAME */}
            <mesh position={[0, 0, -0.05]}>
                <boxGeometry args={[3.2, 4.2, 0.1]} />
                <meshStandardMaterial color="#2d2d2d" roughness={0.8} />
            </mesh>

            {/* CANVAS (Clickable) */}
            <mesh
                onPointerOver={() => mode === 'roaming' && setHover(true)}
                onPointerOut={() => setHover(false)}
                onClick={(e) => {
                    e.stopPropagation()
                    if (mode === 'roaming') {
                        // Trigger sketch transition
                        let obj = { val: 0 }
                        gsap.to(obj, {
                            val: 1,
                            duration: 0.8,
                            ease: "power2.in",
                            onUpdate: () => setSketchIntensity(obj.val),
                            onComplete: () => {
                                enterPainting(id)
                                gsap.to(obj, {
                                    val: 0,
                                    duration: 1.2,
                                    ease: "power2.out",
                                    delay: 0.5,
                                    onUpdate: () => setSketchIntensity(obj.val)
                                })
                            }
                        })
                    }
                }}
            >
                <planeGeometry args={[3, 4]} />
                <meshStandardMaterial
                    color={hovered ? "#ffddaa" : color}
                    emissive={hovered ? "#ffddaa" : "#000000"}
                    emissiveIntensity={hovered ? 0.2 : 0}
                />
            </mesh>

            {/* LABEL */}
            <Text
                position={[0, -2.5, 0.1]}
                fontSize={0.2}
                color="white"
                anchorX="center"
                anchorY="top"
                maxWidth={2.5}
            >
                {label}
            </Text>
        </group>
    )
}
