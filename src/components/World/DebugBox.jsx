import React from 'react'

export function DebugBox({ position = [0, 0, 0], color = "red" }) {
    return (
        <mesh position={position}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={color} wireframe />
        </mesh>
    )
}
