import { useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '../../stores/useGameStore'
import * as THREE from 'three'

export function Painting({
    id,
    position = [0, 1.5, 0],
    rotation = [0, 0, 0],
    color = '#ff0055',
    label = 'Artifact'
}) {
    const group = useRef()
    const enterPainting = useGameStore((state) => state.enterPainting)
    const [hovered, setHover] = useState(false)

    // Simple hover animation
    useFrame((state, delta) => {
        if (hovered) {
            group.current.scale.lerp(new THREE.Vector3(1.1, 1.1, 1.1), 0.1)
        } else {
            group.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
        }
    })

    return (
        <group
            ref={group}
            position={position}
            rotation={rotation}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
            onClick={() => {
                console.log('Clicked painting:', id)
                enterPainting(id)
            }}
        >
            {/* Frame */}
            <mesh>
                <boxGeometry args={[3, 2, 0.1]} />
                <meshStandardMaterial color="#333" />
            </mesh>

            {/* Canvas / Art Area */}
            <mesh position={[0, 0, 0.06]}>
                <planeGeometry args={[2.8, 1.8]} />
                <meshStandardMaterial color={color} roughness={0.2} metalness={0.5} />
            </mesh>

            {/* Label (Floating Text) */}
            <Text
                position={[0, -1.2, 0]}
                fontSize={0.15}
                color="black"
                anchorX="center"
                anchorY="middle"
            >
                {label.toUpperCase()}
            </Text>
        </group>
    )
}
