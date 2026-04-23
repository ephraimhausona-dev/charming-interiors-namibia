'use client'

import { useEffect, useState } from 'react'

interface ARViewerProps {
  modelSrc: string
  iosSrc?: string
  alt?: string
}

export function ARViewer({ modelSrc, iosSrc, alt = 'Furniture 3D model' }: ARViewerProps) {
  const [isDesktop, setIsDesktop] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    import('@google/model-viewer').then(() => setLoaded(true))
    setIsDesktop(!/Mobi|Android/i.test(navigator.userAgent))
  }, [])

  if (isDesktop) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-sand-light min-h-[400px]">
        <div className="w-16 h-16 border border-charcoal/20 flex items-center justify-center mb-6">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-charcoal/40">
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <circle cx="12" cy="17" r="1" />
          </svg>
        </div>
        <p className="font-serif text-2xl text-charcoal mb-3">AR requires a mobile device</p>
        <p className="text-charcoal-muted text-sm max-w-xs">
          Open this page on your phone to place furniture in your room using augmented reality.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full min-h-[500px] relative bg-sand-light">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-sand border-t-charcoal rounded-full animate-spin" />
        </div>
      )}
      {loaded && (
        <model-viewer
          src={modelSrc}
          ios-src={iosSrc}
          ar
          ar-modes="webxr scene-viewer quick-look"
          camera-controls
          auto-rotate
          shadow-intensity="1"
          alt={alt}
          style={{ width: '100%', height: '600px', background: 'transparent' }}
        />
      )}
    </div>
  )
}
