import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useGameStore } from '../../stores/useGameStore'
import * as THREE from 'three'
import gsap from 'gsap'

export function CameraController({ playerRef }) {
    const { camera, gl } = useThree()
    const mode = useGameStore((state) => state.mode)
    const activeArtifact = useGameStore((state) => state.activeArtifact)

    // Ref for OrbitControls to enable/disable them
    const controlsRef = useRef()

    // Update logic
    useFrame((state, delta) => {
        // If roaming, we follow user (Player component usually handles this, 
        // but we can move the logic here or keep it synced. 
        // For now, Player handles its own camera, so we only interfere if mode === focus)

        if (mode === 'focus' && controlsRef.current) {
            controlsRef.current.enabled = true
            controlsRef.current.update()
        } else if (controlsRef.current) {
            controlsRef.current.enabled = false
        }
    })

    // Listen for mode changes to trigger GSAP animations
    useEffect(() => {
        if (mode === 'focus' && activeArtifact) {
            // Find the artifact in the scene (simplified: we calculate based on specialized knowledge or pass position)
            // Ideally, we'd look up the object by ID in scene traversal, but let's cheat and look at known positions map for now
            // OR better: The Artifact component could report its position on click. 
            // For this iteration, let's assume we want to focus on a specific point relative to the artifact.

            // WORKAROUND: Since we don't have the exact position in the store, we will use a "Look At" approach
            // We will perform a search for the object with the specific ID userData or name? 
            // Actually, let's just make the camera move to a "Inspect" position known for that artifact ID in a lookup map here.

            // Updated Layout Coordinates matching Scene.jsx (Safe Center +/- 6)
            const focusTargets = {
                'venus': { pos: [0, 2, 33], target: [0, 1.2, 30] },
                'thutmose': { pos: [-6, 2, 23], target: [-6, 1, 20] },
                'jaguar': { pos: [6, 2, 23], target: [6, 1, 20] },
                'ankh': { pos: [-6, 2, 13], target: [-6, 1, 10] },
                'cross': { pos: [6, 2, 13], target: [6, 1, 10] },
                'pieta': { pos: [0, 2, -5], target: [0, 1, -10] }
            }

            const config = focusTargets[activeArtifact]
            if (config) {
                // Animate position
                gsap.to(camera.position, {
                    x: config.pos[0],
                    y: config.pos[1],
                    z: config.pos[2],
                    duration: 1.5,
                    ease: "power2.inOut"
                })

                // Animate target (this requires controls to be updated or manual lookAt tweening)
                // If using OrbitControls, we animate the controls.target
                if (controlsRef.current) {
                    gsap.to(controlsRef.current.target, {
                        x: config.target[0],
                        y: config.target[1],
                        z: config.target[2],
                        duration: 1.5,
                        ease: "power2.inOut"
                    })
                }
            }
        }

        if (mode === 'roaming') {
            // Return to player (Player component handles the per-frame update, 
            // but we might need a smooth transition back? 
            // Player component Lerps every frame, so it should 'catch up' smoothly automatically once we stop overriding.
        }
    }, [mode, activeArtifact, camera])

    return (
        <OrbitControls
            ref={controlsRef}
            enabled={false}
            enablePan={false}
            minDistance={2}
            maxDistance={6}
        />
    )
}
