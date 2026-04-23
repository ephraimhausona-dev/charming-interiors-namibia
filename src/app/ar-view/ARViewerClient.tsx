'use client'

import { useSearchParams } from 'next/navigation'
import { ARViewer } from '@/components/ar/ARViewer'

export function ARViewerClient() {
  const searchParams = useSearchParams()
  const model = searchParams.get('model') || '/models/SheenChair.glb'

  return <ARViewer modelSrc={model} alt="Charming Interiors furniture model" />
}
