"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { isPaletteId, PALETTE_STORAGE_KEY, type PaletteId } from "@/lib/palettes"

type PaletteContextType = {
  palette: PaletteId
  setPalette: (palette: PaletteId) => void
}

const PaletteContext = createContext<PaletteContextType | undefined>(undefined)

function applyPalette(palette: PaletteId) {
  if (palette === "default") {
    document.documentElement.removeAttribute("data-palette")
    return
  }
  document.documentElement.setAttribute("data-palette", palette)
}

export function PaletteProvider({ children }: { children: ReactNode }) {
  const [palette, setPaletteState] = useState<PaletteId>("default")

  useEffect(() => {
    const saved = localStorage.getItem(PALETTE_STORAGE_KEY)
    if (isPaletteId(saved)) {
      setPaletteState(saved)
      applyPalette(saved)
    }
  }, [])

  const setPalette = (next: PaletteId) => {
    setPaletteState(next)
    localStorage.setItem(PALETTE_STORAGE_KEY, next)
    applyPalette(next)
  }

  return (
    <PaletteContext.Provider value={{ palette, setPalette }}>
      {children}
    </PaletteContext.Provider>
  )
}

export function usePalette() {
  const context = useContext(PaletteContext)
  if (context === undefined) {
    throw new Error("usePalette must be used within a PaletteProvider")
  }
  return context
}
