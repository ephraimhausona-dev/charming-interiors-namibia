'use client'

import { useEffect, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { MaterialOption } from '@/types/furniture'

interface FurnitureModelProps {
  modelFile: string
  selectedMaterial: MaterialOption
}

export function FurnitureModel({ modelFile, selectedMaterial }: FurnitureModelProps) {
  const { scene } = useGLTF(modelFile)
  const clonedScene = useRef(scene.clone(true))

  useEffect(() => {
    clonedScene.current = scene.clone(true)
  }, [scene])

  useEffect(() => {
    const color = new THREE.Color(selectedMaterial.color)
    clonedScene.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const applyColor = (mat: THREE.Material) => {
          if (mat instanceof THREE.MeshStandardMaterial) {
            const updated = mat.clone()
            updated.color = color
            updated.map = null
            updated.needsUpdate = true
            return updated
          }
          return mat
        }

        if (Array.isArray(child.material)) {
          child.material = child.material.map(applyColor)
        } else {
          child.material = applyColor(child.material)
        }
      }
    })
  }, [selectedMaterial])

  return (
    <primitive
      object={clonedScene.current}
      position={[0, -0.5, 0]}
      scale={1.2}
    />
  )
}
