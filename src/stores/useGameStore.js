import { create } from 'zustand'

export const useGameStore = create((set) => ({
    intro: true,
    setIntro: (val) => set({ intro: val }),
    mode: 'roaming', // 'roaming' | 'focus'
    activeArtifact: null, // Now holds the full object: { id, title, description, ... }

    // Sketch Transition State
    sketchIntensity: 0,
    setSketchIntensity: (val) => set({ sketchIntensity: val }),

    enterPainting: (id) => {
        // Look up the artifact details from our "Database" (simulated here or in Scene)
        // For now, we just set the ID and let the UI handle the content lookup or receive the object directly.
        set({ mode: 'focus', activeArtifact: id })
    },

    exitPainting: () => set({ mode: 'roaming', activeArtifact: null }),
}))
