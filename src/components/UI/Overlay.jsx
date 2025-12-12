import { useState, useEffect, useRef } from 'react'
import { useGameStore } from '../../stores/useGameStore'
import { motion, AnimatePresence } from 'framer-motion'
import { artifactData } from '../../data/artifactData'

export function Overlay() {
    const activeArtifact = useGameStore((state) => state.activeArtifact)
    const exitPainting = useGameStore((state) => state.exitPainting)
    const [showVideo, setShowVideo] = useState(false)
    const [showDetail, setShowDetail] = useState(false)
    const videoRef = useRef(null)

    // Reset state when artifact changes
    useEffect(() => {
        if (activeArtifact) {
            setShowVideo(true)
            setShowDetail(false)
            // Small timeout to allow render before play
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.currentTime = 0
                    videoRef.current.play().catch(e => console.log("Video autoplay failed", e))
                }
            }, 100)
        } else {
            setShowVideo(false)
            setShowDetail(false)
        }
    }, [activeArtifact])

    const handleVideoEnd = () => {
        setShowVideo(false)
        setShowDetail(true)
    }

    // Get info or fallback
    const info = activeArtifact ? (artifactData[activeArtifact] || {
        title: activeArtifact,
        year: 'Unknown',
        description: 'Detailed information for this artifact is being curated.',
        material: 'Unknown',
        origin: 'Unknown'
    }) : null

    return (
        <AnimatePresence>
            {/* 1. VIDEO TRANSITION LAYER */}
            {activeArtifact && showVideo && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        background: 'black',
                        zIndex: 3000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <video
                        ref={videoRef}
                        src="/videos/gallery_intro.mp4"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        muted={false}
                        playsInline
                        onEnded={handleVideoEnd}
                    />
                    <button
                        onClick={handleVideoEnd}
                        style={{
                            position: 'absolute', bottom: 40, right: 40,
                            color: 'white', background: 'rgba(0,0,0,0.5)',
                            border: '1px solid white', padding: '10px 24px',
                            cursor: 'pointer', fontFamily: 'Inter, sans-serif'
                        }}
                    >
                        SKIP SEQUENCE
                    </button>
                </motion.div>
            )}

            {/* 2. DETAIL INFO PAGE (The "New Section") */}
            {activeArtifact && showDetail && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                    transition={{ duration: 0.8 }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: 2000,
                        background: 'rgba(5, 5, 10, 0.90)', // Deep dark overlay
                        backdropFilter: 'blur(15px)',
                        color: 'white',
                        overflowY: 'auto' // Scrollable
                    }}
                >
                    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>

                        {/* Header Navigation */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
                            <div style={{ opacity: 0.5, letterSpacing: '0.2em', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>
                                ABHILANSHU MUSEUM / COLLECTION / {info.origin.toUpperCase()}
                            </div>
                            <button
                                onClick={exitPainting}
                                style={{
                                    background: 'transparent',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    borderRadius: '50%',
                                    width: '50px',
                                    height: '50px',
                                    color: 'white',
                                    fontSize: '1.2rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => { e.target.style.background = 'white'; e.target.style.color = 'black' }}
                                onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'white' }}
                            >
                                ✕
                            </button>
                        </div>

                        {/* Title Section */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(3rem, 6vw, 6rem)', lineHeight: 1.1, marginBottom: '1rem' }}>
                                {info.title}
                            </h1>
                            <div style={{ display: 'flex', gap: '2rem', fontSize: '1.1rem', opacity: 0.8, fontFamily: 'Inter, sans-serif' }}>
                                <span>{info.year}</span>
                                <span>•</span>
                                <span>{info.material}</span>
                            </div>
                        </motion.div>

                        {/* Content Split */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '4rem' }}>

                            {/* Left: Description */}
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <p style={{ fontSize: '1.25rem', lineHeight: '1.8', fontFamily: 'Inter, sans-serif', opacity: 0.9, marginBottom: '2rem' }}>
                                    {info.description}
                                </p>
                                <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                    <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem' }}>Curator's Note</h3>
                                    <p style={{ opacity: 0.7, fontSize: '0.95rem', fontStyle: 'italic' }}>
                                        "This piece represents a pivotal moment in the artistic development of {info.origin}, showcasing unprecedented mastery over {info.material.toLowerCase()}."
                                    </p>
                                </div>
                            </motion.div>

                            {/* Right: Visual Data */}
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                style={{
                                    background: 'radial-gradient(circle at center, rgba(255,215,0,0.1) 0%, rgba(0,0,0,0) 70%)',
                                    border: '1px solid rgba(255,215,0,0.2)',
                                    borderRadius: '12px',
                                    height: '400px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏛️</div>
                                <p style={{ opacity: 0.5, letterSpacing: '0.1em' }}>ARTIFACT PREVIEW</p>
                            </motion.div>

                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
