import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../../stores/useGameStore'

export function Intro() {
    const intro = useGameStore((state) => state.intro)
    const setIntro = useGameStore((state) => state.setIntro)

    const handleEnter = () => {
        setIntro(false)
        // Audio trigger hook or logic can go here or be reactive in App
        const audio = document.getElementById('ambient-audio')
        if (audio) {
            audio.volume = 0.5
            audio.play().catch(e => console.log("Audio autoplay prevented", e))
        }
    }

    return (
        <AnimatePresence>
            {intro && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 2, ease: "easeInOut" } }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: '#000',
                        zIndex: 2000,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                    }}
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: '4rem',
                            letterSpacing: '0.5em',
                            fontWeight: 300,
                            textTransform: 'uppercase',
                            marginBottom: '2rem',
                            textAlign: 'center'
                        }}
                    >
                        ABHILANSHU MUSEUM
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.2rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '3rem', textAlign: 'center' }}>
                            Immersive Antiquity Collection
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 1 }}
                    >
                        <button
                            onClick={handleEnter}
                            style={{
                                background: 'transparent',
                                border: '1px solid rgba(255,255,255,0.3)',
                                padding: '1rem 3rem',
                                color: 'white',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.2em',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'white'
                                e.target.style.color = 'black'
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'transparent'
                                e.target.style.color = 'white'
                            }}
                        >
                            Enter Experience
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
