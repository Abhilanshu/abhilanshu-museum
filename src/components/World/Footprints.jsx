import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance } from '@react-three/drei'
import * as THREE from 'three'

export function Footprints({ playerGroup }) {
    const [steps, setSteps] = useState([])
    const lastPos = useRef(new THREE.Vector3())

    useFrame((state) => {
        if (!playerGroup.current) return

        // 1. Add new steps
        const currentPos = playerGroup.current.position
        if (currentPos.distanceTo(lastPos.current) > 0.5) {
            // Add left/right offset based on step count for realism? Simplified for now.
            setSteps(prev => [
                ...prev,
                {
                    position: [currentPos.x, 0.02, currentPos.z],
                    rotation: playerGroup.current.rotation.y,
                    opacity: 1,
                    id: Math.random()
                }
            ].slice(-20)) // Keep last 20 steps
            lastPos.current.copy(currentPos)
        }

        // 2. Fade out logic (Managed in the Instance or parent? 
        // Doing it in React state is slow for frame updates. 
        // Better to use a shader or imperative ref update, but let's try simple opacity first.)
    })

    return (
        <Instances range={steps.length}>
            <circleGeometry args={[0.15, 32]} />
            <meshStandardMaterial color="#333" transparent opacity={0.3} depthWrite={false} />
            {steps.map(step => (
                <Footprint key={step.id} {...step} />
            ))}
        </Instances>
    )
}

function Footprint({ position, rotation, opacity }) {
    const ref = useRef()
    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, 0, delta * 0.5)
            ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, 0, delta * 0.5)
        }
    })
    return (
        <Instance
            ref={ref}
            position={position}
            rotation={[-Math.PI / 2, 0, rotation]}
        />
    )
}
