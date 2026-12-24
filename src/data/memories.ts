import memory01 from '../assets/memory-01.jpg'
import memory02 from '../assets/memory-02.jpg'
import memory03 from '../assets/memory-03.jpg'
import memory04 from '../assets/memory-04.jpg'
import memory05 from '../assets/memory-05.jpg'
import memory06 from '../assets/memory-06.jpg'
import type { MemoryItem } from '../types/memory'

/**
 * Koleksi enam bingkai visual dari satu sesi pemotretan.
 */
export const MEMORIES_COLLECTION: readonly MemoryItem[] = [
  {
    id: 'memory-01',
    frameNumber: '01',
    image: memory01,
    caption: 'Awal dari Bingkai Ini',
    alt: 'Fauzah dan pasangan dalam bingkai pembuka koleksi pemotretan',
    aspectRatio: 'landscape',
    objectPosition: 'center center',
  },
  {
    id: 'memory-02',
    frameNumber: '02',
    image: memory02,
    caption: 'Sedikit Lebih Dekat',
    alt: 'Potret intim yang mengabadikan momen kebersamaan',
    aspectRatio: 'portrait',
    objectPosition: 'center 25%',
  },
  {
    id: 'memory-03',
    frameNumber: '03',
    image: memory03,
    caption: 'Senyum Favoritmu',
    alt: 'Potret yang menampilkan senyum hangat Fauzah',
    aspectRatio: 'portrait',
    objectPosition: 'center 20%',
  },
  {
    id: 'memory-04',
    frameNumber: '04',
    image: memory04,
    caption: 'Sekadar Menjadi Kita',
    alt: 'Momen potret tenang dan hangat dari sesi pemotretan yang sama',
    aspectRatio: 'portrait',
    objectPosition: 'center 25%',
  },
  {
    id: 'memory-05',
    frameNumber: '05',
    image: memory05,
    caption: 'Pemandangan Favoritku',
    alt: 'Bingkai editorial dalam cahaya lembut dari koleksi pemotretan',
    aspectRatio: 'editorial',
    objectPosition: 'center 25%',
  },
  {
    id: 'memory-06',
    frameNumber: '06',
    image: memory06,
    caption: 'Seni Tentang Kita',
    alt: 'Potret penutup dari enam bingkai koleksi pemotretan',
    aspectRatio: 'portrait',
    objectPosition: 'center 25%',
  },
] as const

export const TOTAL_MEMORY_FRAMES = MEMORIES_COLLECTION.length
