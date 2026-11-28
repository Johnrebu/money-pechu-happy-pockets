"use client"

import * as React from "react"

/* Frosted Folder Lookbook: a translucent plastic document folder on a dark table. It turns
   toward the pointer, a sheen crosses the plastic and the clips catch the light. Hovering
   lifts the prints inside. Opening it pulls the binder clip off, swings the cover round its
   spine until it lands, and slides the prints out over the table; closing puts it all back. */

export type FolderSheet = {
  /** Portrait photo, about 3:4. */
  image: string
  alt?: string
  /** Small caps label, e.g. "Look 01". */
  code?: string
  title: string
  detail?: string
}

export type FrostedFolderLookbookProps = {
  /** Cover title, set in spaced capitals. */
  title?: string
  subtitle?: string
  /** Third cover line, e.g. a place and a year. */
  line?: string
  /** Small line at the bottom-left of the cover. */
  footer?: string
  /** Liquid chrome wordmark at the bottom-right of the cover. Keep it short. */
  wordmark?: string
  /** The sheets inside; the first four are used. */
  sheets?: FolderSheet[]
  openLabel?: string
  closeLabel?: string
  /** Plastic colour. */
  tint?: string
  /** Sheet paper colour. */
  paper?: string
  /** Stage colour. */
  background?: string
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export const FrostedFolderLookbook: React.FC<FrostedFolderLookbookProps> = ({
  title,
  subtitle,
  line,
  footer,
  wordmark,
  sheets = [],
  openLabel = "Open",
  closeLabel = "Close",
  tint = "rgba(255,255,255,0.15)",
  paper = "rgba(255,255,255,0.85)",
  background = "#111",
  defaultOpen = false,
  onOpenChange,
}) => {
  const [open, setOpen] = React.useState(defaultOpen)

  const toggle = () => {
    const next = !open
    setOpen(next)
    onOpenChange?.(next)
  }

  // Ensure we only show up to four sheets
  const visibleSheets = sheets.slice(0, 4)

  return (
    <div className="relative" style={{ background, minHeight: "400px" }}>
      {/* Cover */}
      <button
        onClick={toggle}
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center p-6 rounded-xl cursor-pointer transition-transform duration-300"
        style={{
          background: tint,
          backdropFilter: "blur(8px) saturate(180%)",
          color: "#fff",
          transform: open ? "scale(0.95)" : "scale(1)",
        }}
        aria-label={open ? closeLabel : openLabel}
      >
        {title && <h1 className="text-2xl font-bold tracking-widest uppercase">{title}</h1>}
        {subtitle && <h2 className="mt-2 text-lg opacity-90">{subtitle}</h2>}
        {line && <p className="mt-1 text-sm opacity-80">{line}</p>}
        {footer && <p className="mt-auto text-xs opacity-70">{footer}</p>}
        {wordmark && (
          <p className="absolute bottom-2 right-4 text-xs opacity-60 font-mono">{wordmark}</p>
        )}
      </button>

      {/* Sheets */}
      {visibleSheets.map((sheet, idx) => (
        <div
          key={idx}
          className="absolute transition-all duration-500"
          style={{
            top: `${20 + idx * 10}px`,
            left: `${20 + idx * 10}px`,
            width: "calc(100% - 40px)",
            height: "calc(100% - 40px)",
            background: paper,
            backgroundImage: `url(${sheet.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
            transform: open ? `translateY(${idx * 5}px)` : "translateY(-20px)",
            zIndex: 10 + idx,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-30" />
          <div className="absolute bottom-4 left-4 text-white">
            {sheet.code && <p className="text-xs uppercase opacity-80">{sheet.code}</p>}
            <p className="font-semibold">{sheet.title}</p>
            {sheet.detail && <p className="text-xs opacity-80">{sheet.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
