export type MemoryAspectRatio = 'landscape' | 'portrait' | 'editorial'

export interface MemoryItem {
  id: string
  frameNumber: string
  image: string
  caption: string
  alt: string
  aspectRatio: MemoryAspectRatio
  objectPosition?: string
}
