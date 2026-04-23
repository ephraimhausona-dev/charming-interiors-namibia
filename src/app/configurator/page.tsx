'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ConfiguratorControls } from '@/components/configurator/ConfiguratorControls'
import { Spinner } from '@/components/ui/Spinner'
import { FURNITURE_PRODUCTS } from '@/lib/constants'

const ConfiguratorCanvas = dynamic(
  () => import('@/components/configurator/ConfiguratorCanvas').then((m) => m.ConfiguratorCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 bg-sand-light flex items-center justify-center min-h-[500px]">
        <Spinner className="w-8 h-8" />
      </div>
    ),
  }
)

export default function ConfiguratorPage() {
  const product = FURNITURE_PRODUCTS[0]
  const [selectedMaterial, setSelectedMaterial] = useState(product.materials[0])

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen flex flex-col">
        <div className="px-6 py-8 max-w-7xl mx-auto w-full">
          <p className="text-xs uppercase tracking-[0.25em] text-charcoal-muted mb-2">3D Configurator</p>
          <h1 className="font-serif text-3xl text-charcoal">Design your piece.</h1>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 max-w-7xl mx-auto w-full px-6 pb-12 gap-4">
          <div className="flex-1 min-h-[500px]">
            <ConfiguratorCanvas product={product} selectedMaterial={selectedMaterial} />
          </div>
          <ConfiguratorControls
            product={product}
            selectedMaterial={selectedMaterial}
            onMaterialChange={setSelectedMaterial}
          />
        </div>
      </main>
      <Footer />
    </>
  )
}
