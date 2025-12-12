import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../../stores/useGameStore'

export function CustomCursor() {
    const cursorRef = useRef(null)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)
    const mode = useGameStore((state) => state.mode)

    useEffect(() => {
        const moveCursor = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY })

            // Check if hovering over interactive elements
            const target = e.target
            const isInteractive = target.tagName === 'BUTTON' || target.tagName === 'A' || target.style.cursor === 'pointer'
            setIsHovering(isInteractive)
        }

        const clickCursor = () => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = 'translate(-50%, -50%) scale(0.8)'
                setTimeout(() => {
                    if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
                }, 100)
            }
        }

        window.addEventListener('mousemove', moveCursor)
        window.addEventListener('mousedown', clickCursor)

        return () => {
            window.removeEventListener('mousemove', moveCursor)
            window.removeEventListener('mousedown', clickCursor)
        }
    }, [])

    return (
        <>
            <motion.div
                ref={cursorRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    x: mousePosition.x,
                    y: mousePosition.y,
                    pointerEvents: 'none',
                    zIndex: 9999,
                    transform: 'translate(-50%, -50%)',
                }}
            >
                {/* Outer Ring */}
                <motion.div
                    animate={{
                        scale: isHovering || mode === 'focus' ? 1.5 : 1,
                        borderColor: mode === 'focus' ? '#00ffcc' : '#FFD700'
                    }}
                    style={{
                        width: '40px',
                        height: '40px',
                        border: '1px solid #FFD700',
                        borderRadius: '50%',
                        position: 'absolute',
                        top: '-20px',
                        left: '-20px',
                        transition: 'all 0.1s ease-out'
                    }}
                />

                {/* Inner Dot */}
                <div style={{
                    width: '6px',
                    height: '6px',
                    background: '#FFD700',
                    borderRadius: '50%',
                    position: 'absolute',
                    top: '-3px',
                    left: '-3px'
                }} />
            </motion.div>

            {/* Hide Default Cursor */}
            <style>{`body { cursor: none; }`}</style>
        </>
    )
}
