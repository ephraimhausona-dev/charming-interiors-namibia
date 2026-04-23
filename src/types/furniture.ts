export interface FurnitureProduct {
  id: string
  name: string
  modelFile: string
  category: 'sofa' | 'chair' | 'table' | 'shelf' | 'bed'
  materials: MaterialOption[]
}

export interface MaterialOption {
  id: string
  name: string
  category: 'upholstery' | 'frame' | 'legs'
  textureFile?: string
  color: string
}
