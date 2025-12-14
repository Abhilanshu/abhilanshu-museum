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
            // [FIXED] Updated Focus Targets for Current Artifacts
            const focusTargets = {
                'cat': { pos: [-3, 1.5, -5], target: [-3, 1, -8] },
                'statuary': { pos: [0, 1.5, -5], target: [0, 1, -8] },
                'pharaoh': { pos: [3, 1.5, -5], target: [3, 1, -8] },
                'ankh': { pos: [6, 1.5, -4], target: [6, 1, -7] },
                // Fallback for any unknown ID
                'default': { pos: [0, 2, 0], target: [0, 0, -8] }
            }

            const config = focusTargets[activeArtifact] || focusTargets['default']

            if (config) {
                // Animate position (Smooth Glide)
                gsap.to(camera.position, {
                    x: config.pos[0],
                    y: config.pos[1],
                    z: config.pos[2],
                    duration: 1.2, // Slightly faster for responsiveness
                    ease: "power3.inOut"
                })

                // Animate target (LookAt)
                if (controlsRef.current) {
                    gsap.to(controlsRef.current.target, {
                        x: config.target[0],
                        y: config.target[1],
                        z: config.target[2],
                        duration: 1.2,
                        ease: "power3.inOut",
                        onUpdate: () => controlsRef.current.update() // Force update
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
