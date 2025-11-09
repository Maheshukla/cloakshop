"use client"

import React from 'react'
import { usePathname } from 'next/navigation'
import TopFixed from './TopFixed'

export default function TopFixedWrapper() {
  const pathname = usePathname()

  // Hide the full TopFixed (marquee + category strip) on auth pages (including catch-all)
  if (!pathname) return null
  if (pathname.startsWith('/sign-in') || pathname.startsWith('/sign-up')) return null

  // Render TopFixed and a spacer element so main content is pushed below the fixed header
  return (
    <>
      <TopFixed />
      <div aria-hidden className="h-[140px] md:h-[100px]" />
    </>
  )
}
