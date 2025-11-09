'use client'

import dynamic from 'next/dynamic'

// Client-only dynamic import
const HeroSlider = dynamic(() => import('./HeroSlider'), { ssr: false })

export default function HeroSliderWrapper() {
  return <HeroSlider />
}
