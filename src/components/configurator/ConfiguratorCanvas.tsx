'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { FurnitureModel } from './FurnitureModel'
import { Spinner } from '@/components/ui/Spinner'
import type { FurnitureProduct, MaterialOption } from '@/types/furniture'

interface ConfiguratorCanvasProps {
  product: FurnitureProduct
  selectedMaterial: MaterialOption
}

function CanvasScene({ product, selectedMaterial }: ConfiguratorCanvasProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0.8, 3.5], fov: 45 }}
      className="w-full h-full"
      gl={{ antialias: true }}
    >
      <Suspense fallback={null}>
        <Environment preset="apartment" />
        <FurnitureModel modelFile={product.modelFile} selectedMaterial={selectedMaterial} />
        <ContactShadows opacity={0.4} scale={4} blur={2} far={4} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2}
        minDistance={1.5}
        maxDistance={6}
      />
    </Canvas>
  )
}

export function ConfiguratorCanvas({ product, selectedMaterial }: ConfiguratorCanvasProps) {
  return (
    <div className="relative w-full h-full bg-sand-light">
      <Suspense
        fallback={
          <div className="absolute inset-0 flex items-center justify-center">
            <Spinner className="w-8 h-8" />
          </div>
        }
      >
        <CanvasScene product={product} selectedMaterial={selectedMaterial} />
      </Suspense>
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-charcoal-muted pointer-events-none">
        Drag to rotate · Scroll to zoom
      </p>
    </div>
  )
}

// SSR-safe wrapper exported for use in page.tsx
export const ConfiguratorCanvasDynamic = dynamic(
  () => Promise.resolve(ConfiguratorCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-sand-light flex items-center justify-center">
        <Spinner className="w-8 h-8" />
      </div>
    ),
  }
)
