import { useRef, useEffect, useState } from 'react'
import { useGLTF, useAnimations, useKeyboardControls, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '../../stores/useGameStore'
import { Footprints } from '../World/Footprints'

export function Player() {
    // Back to the original character
    const model = useGLTF('/models/character.glb')
    const { actions, names } = useAnimations(model.animations, model.scene)
    const group = useRef()
    const controlsRef = useRef()

    // Controls
    const [, get] = useKeyboardControls()

    // State
    const mode = useGameStore((state) => state.mode)
    const [animation, setAnimation] = useState('Idle')

    // Configuration
    const speed = 4
    const rotationSpeed = 15

    // Boundaries (Expanded for Hintze Hall - Large Hall)
    const BOUNDS = { x: 30, z: 50 }

    // Animation mapping setup
    const idleAnim = names.find(n => n.toLowerCase().includes('idle')) || names[0]
    const walkAnim = names.find(n => n.toLowerCase().includes('walk') || n.toLowerCase().includes('run')) || names[1] || names[0]

    useEffect(() => {
        Object.values(actions).forEach(action => action.fadeOut(0.3))
        const actionName = animation === 'Walk' ? walkAnim : idleAnim
        const action = actions[actionName]
        if (action) action.reset().fadeIn(0.3).play()
    }, [animation, actions, idleAnim, walkAnim])

    useFrame((state, delta) => {
        if (!group.current) return

        // IF IN FOCUS MODE: Disable player logic, rely on CameraController
        if (mode === 'focus') {
            if (animation !== 'Idle') setAnimation('Idle')
            return
        }

        const { forward, backward, left, right } = get()
        const isMoving = forward || backward || left || right

        if (isMoving && animation !== 'Walk') setAnimation('Walk')
        if (!isMoving && animation !== 'Idle') setAnimation('Idle')

        if (isMoving && controlsRef.current) {
            // Get Camera Direction (ignoring Y for movement planar logic)
            const camera = state.camera
            const forwardVector = new THREE.Vector3()
            const rightVector = new THREE.Vector3()

            camera.getWorldDirection(forwardVector)
            forwardVector.y = 0
            forwardVector.normalize()

            rightVector.crossVectors(camera.up, forwardVector).normalize().negate()

            // Calculate desired move vector based on Camera View
            const moveVector = new THREE.Vector3(0, 0, 0)

            if (forward) moveVector.add(forwardVector)
            if (backward) moveVector.sub(forwardVector)
            if (left) moveVector.add(rightVector)
            if (right) moveVector.sub(rightVector)

            if (moveVector.lengthSq() > 0) {
                moveVector.normalize()

                // Calculate potential new position
                const nextX = group.current.position.x + moveVector.x * speed * delta
                const nextZ = group.current.position.z + moveVector.z * speed * delta

                // COLLISION / BOUNDARY CHECK
                // Simple Clamp Logic to keep inside box
                if (Math.abs(nextX) < BOUNDS.x) {
                    group.current.position.x = nextX
                }
                if (Math.abs(nextZ) < BOUNDS.z) {
                    group.current.position.z = nextZ
                }

                // Apply Rotation
                const targetRotation = Math.atan2(moveVector.x, moveVector.z)
                let diff = targetRotation - group.current.rotation.y
                while (diff > Math.PI) diff -= Math.PI * 2
                while (diff < -Math.PI) diff += Math.PI * 2
                group.current.rotation.y += diff * rotationSpeed * delta
            }
        }

        // ORBIT CAMERA FOLLOW LOGIC
        if (controlsRef.current) {
            const targetPos = group.current.position.clone().add(new THREE.Vector3(0, 1.5, 0))
            controlsRef.current.target.lerp(targetPos, 0.2)
            controlsRef.current.update()
        }
    })

    return (
        <>
            <group ref={group}>
                <primitive object={model.scene} scale={0.5} />
            </group>

            {/* Footprints Trail */}
            <Footprints playerGroup={group} />

            {/* Active Camera Control for Roaming */}
            {mode === 'roaming' && (
                <OrbitControls
                    ref={controlsRef}
                    enableZoom={true}
                    maxPolarAngle={Math.PI / 2 - 0.1}
                    minDistance={3}
                    maxDistance={10}
                    makeDefault
                />
            )}
        </>
    )
}
