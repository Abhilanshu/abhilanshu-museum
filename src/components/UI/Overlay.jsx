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

// [UPDATED] DETAIL INFO PAGE (Vert Menthe Style: Staggered Entry)
            {activeArtifact && showDetail && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                    transition={{ duration: 1.0 }} // Slower overall fade
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: 2000,
                        background: 'rgba(5, 5, 12, 0.85)', // Slightly lighter to see blur
                        backdropFilter: 'blur(20px)', // Heavy blur
                        color: 'white',
                        overflowY: 'auto'
                    }}
                >
                    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '6rem 4rem' }}>

                        {/* Header Navigation */}
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}
                        >
                            <div style={{ opacity: 0.6, letterSpacing: '0.2em', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem' }}>
                                ABHILANSHU MUSEUM / {info.origin.toUpperCase()}
                            </div>
                            <button
                                onClick={exitPainting}
                                style={{
                                    background: 'transparent',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                    borderRadius: '50%',
                                    width: '60px',
                                    height: '60px',
                                    color: 'white',
                                    fontSize: '1.5rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => { e.target.style.background = 'white'; e.target.style.color = 'black'; e.target.style.transform = 'scale(1.1)' }}
                                onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'white'; e.target.style.transform = 'scale(1)' }}
                            >
                                ✕
                            </button>
                        </motion.div>

                        {/* Main Content Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '6rem' }}>

                            {/* LEFT: Typography & Story */}
                            <div>
                                {/* Title - Dramatic Slide Up */}
                                <motion.div
                                    initial={{ y: 100, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6, duration: 1.0, ease: "easeOut" }}
                                >
                                    <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(4rem, 7vw, 7.5rem)', lineHeight: 1, marginBottom: '2rem', letterSpacing: '-0.02em' }}>
                                        {info.title}
                                    </h1>
                                </motion.div>

                                {/* Metadata Line */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.2, duration: 1.0 }}
                                    style={{ display: 'flex', gap: '3rem', fontSize: '1rem', opacity: 0.7, fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}
                                >
                                    <span>{info.year}</span>
                                    <span>{info.material}</span>
                                </motion.div>

                                {/* Description Paragraphs */}
                                <motion.div
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 0.9 }}
                                    transition={{ delay: 1.4, duration: 0.8 }}
                                >
                                    <p style={{ fontSize: '1.35rem', lineHeight: '1.7', fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
                                        {info.description}
                                    </p>
                                </motion.div>
                            </div>

                            {/* RIGHT: Visual / Interactive Preview */}
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                                style={{
                                    height: '600px',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Decorative "Scan" Line */}
                                <motion.div
                                    animate={{ top: ['0%', '100%'] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    style={{ position: 'absolute', left: 0, width: '100%', height: '2px', background: 'rgba(255,255,255,0.1)', boxShadow: '0 0 10px rgba(255,255,255,0.2)' }}
                                />
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '5rem', marginBottom: '1rem', opacity: 0.8 }}>🗿</div>
                                    <div style={{ fontFamily: 'Inter', fontSize: '0.9rem', letterSpacing: '0.2em', opacity: 0.5 }}>ARCHIVE VIEW</div>
                                </div>
                            </motion.div>

                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
