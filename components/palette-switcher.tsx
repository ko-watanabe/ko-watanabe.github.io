"use client"

import { useEffect, useRef, useState } from "react"
import { Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { usePalette } from "@/contexts/palette-context"
import { palettes } from "@/lib/palettes"

export function PaletteSwitcher() {
  const { language } = useLanguage()
  const { palette, setPalette } = usePalette()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const label = language === "ja" ? "配色" : "Colors"

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <Button
        variant="outline"
        size="sm"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        onClick={() => setOpen((value) => !value)}
        className="rounded-none border border-border bg-card px-2 py-1 shadow-lg md:px-3"
      >
        <Palette className="h-3.5 w-3.5 md:h-4 md:w-4" />
      </Button>
      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute right-0 z-50 mt-2 w-64 border border-border bg-card p-2 shadow-lg"
        >
          <p className="px-2 pb-2 text-xs font-medium text-muted-foreground">{label}</p>
          {palettes.map((option) => {
            const selected = option.id === palette
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  setPalette(option.id)
                  setOpen(false)
                }}
                className={`flex w-full items-center gap-3 px-2 py-2 text-left text-sm ${
                  selected ? "bg-secondary text-secondary-foreground" : "hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <span className="flex overflow-hidden border border-border" aria-hidden="true">
                  {option.swatches.map((color) => (
                    <span key={color} className="h-4 w-4" style={{ backgroundColor: color }} />
                  ))}
                </span>
                <span>{language === "ja" ? option.nameJa : option.nameEn}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
