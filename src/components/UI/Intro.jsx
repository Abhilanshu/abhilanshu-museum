import { useEffect, useRef } from 'react'
import { useGameStore } from '../../stores/useGameStore'
import gsap from 'gsap'

export function Intro() {
    const intro = useGameStore((state) => state.intro)
    const setIntro = useGameStore((state) => state.setIntro)

    // Refs for direct DOM manipulation (No State = No Re-renders)
    const containerRef = useRef()
    const topPanelRef = useRef()
    const bottomPanelRef = useRef()
    const textRef = useRef()
    const counterRef = useRef()
    const btnRef = useRef()
    const cursorRef = useRef()

    // Optimization: GSAP QuickSetter for Cursor
    const xSet = useRef()
    const ySet = useRef()

    useEffect(() => {
        if (!intro) return;

        // Initialize QuickSetters
        xSet.current = gsap.quickSetter(cursorRef.current, "x", "px")
        ySet.current = gsap.quickSetter(cursorRef.current, "y", "px")

        const tl = gsap.timeline()

        // 1. Counter Animation (Direct DOM, 0 Re-renders)
        let obj = { val: 0 }
        gsap.to(obj, {
            val: 100,
            duration: 2.5,
            ease: "power2.inOut",
            onUpdate: () => {
                if (counterRef.current) {
                    counterRef.current.textContent = Math.floor(obj.val) + "%"
                }
            },
            onComplete: () => {
                // Show Enter Button
                gsap.to(btnRef.current, { autoAlpha: 1, duration: 0.5 })
            }
        })

        // 2. Optimized Mouse Follower
        const moveCursor = (e) => {
            if (xSet.current && ySet.current) {
                xSet.current(e.clientX)
                ySet.current(e.clientY)
            }
        }
        window.addEventListener('mousemove', moveCursor)
        return () => window.removeEventListener('mousemove', moveCursor)

    }, [intro])

    const handleEnter = () => {
        // Audio
        const audio = document.getElementById('ambient-audio')
        if (audio) {
            audio.volume = 0.5
            audio.play().catch(e => { })
        }

        const tl = gsap.timeline({
            onComplete: () => setIntro(false)
        })

        // SPLIT SCREEN REVEAL
        tl.to([textRef.current, counterRef.current, btnRef.current], { opacity: 0, duration: 0.5 })
            .to(topPanelRef.current, { yPercent: -100, duration: 1.5, ease: "power4.inOut" }, "-=0.2")
            .to(bottomPanelRef.current, { yPercent: 100, duration: 1.5, ease: "power4.inOut" }, "<")
            .to(containerRef.current, { autoAlpha: 0, duration: 0.2 })
    }

    if (!intro) return null

    return (
        <div
            ref={containerRef}
            style={{
                position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                zIndex: 9999, pointerEvents: 'auto', cursor: 'none',
                background: 'transparent'
            }}
        >
            {/* TOP PANEL */}
            <div
                ref={topPanelRef}
                style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '50%',
                    background: '#050510', borderBottom: '1px solid rgba(255,255,255,0.1)',
                    zIndex: 2, willChange: 'transform' // GPU Hint
                }}
            />

            {/* BOTTOM PANEL */}
            <div
                ref={bottomPanelRef}
                style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%', height: '50%',
                    background: '#050510', borderTop: '1px solid rgba(255,255,255,0.1)',
                    zIndex: 2, willChange: 'transform' // GPU Hint
                }}
            />

            {/* CONTENT LAYER */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

                {/* BIG COUNTER */}
                <h1
                    ref={counterRef}
                    style={{
                        color: 'white', fontFamily: "'Playfair Display', serif", fontSize: '15vw',
                        lineHeight: 1, margin: 0, opacity: 0.2
                    }}
                >
                    0%
                </h1>

                {/* TITLE */}
                <div ref={textRef} style={{ position: 'absolute', mixBlendMode: 'difference' }}>
                    <h2 style={{ color: 'white', fontFamily: "'Inter', sans-serif", letterSpacing: '0.5em', textTransform: 'uppercase', fontSize: '1rem' }}>
                        Abhilanshu Gallery
                    </h2>
                </div>

                {/* BUTTON */}
                <button
                    ref={btnRef}
                    onClick={handleEnter}
                    // Hover effects using GSAP direct to Ref
                    onMouseEnter={() => gsap.to(cursorRef.current, { scale: 3, mixBlendMode: 'normal', background: 'white' })}
                    onMouseLeave={() => gsap.to(cursorRef.current, { scale: 1, mixBlendMode: 'difference', background: 'white' })}
                    style={{
                        position: 'absolute', bottom: '15%',
                        background: 'transparent', color: 'white', border: 'none',
                        fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', letterSpacing: '0.2em',
                        cursor: 'none',
                        opacity: 0, visibility: 'hidden'
                    }}
                >
                    ( CLICK TO ENTER )
                </button>
            </div>

            {/* CUSTOM CURSOR DOT */}
            <div
                ref={cursorRef}
                style={{
                    position: 'fixed', top: 0, left: 0, width: '12px', height: '12px', background: 'white', borderRadius: '50%',
                    pointerEvents: 'none', zIndex: 99999, mixBlendMode: 'difference',
                    transform: 'translate(-50%, -50%)',
                    willChange: 'transform' // GPU Hint
                }}
            />
        </div>
    )
}
