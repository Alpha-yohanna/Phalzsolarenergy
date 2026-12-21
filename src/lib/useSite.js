import { createContext, useContext } from 'react'

export const SiteContext = createContext(null)
export const useSite = () => useContext(SiteContext)

// What is open right now. Kept apart so opening a window does not re-render the whole page.
export const OverlayContext = createContext(null)
export const useOverlays = () => useContext(OverlayContext)
