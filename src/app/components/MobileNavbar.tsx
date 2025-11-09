'use client'
import { useState } from 'react'
import Image from 'next/image'
import DrawerMenu from './DrawerMenu'
import InstallPopup from './InstallPopup'

export default function MobileNavbar() {
  const [open, setOpen] = useState(false)
  const [installVisible, setInstallVisible] = useState(false)

  // ✅ Working theme toggle on logo click
  const toggleTheme = () => {
    document.documentElement.classList.toggle('navy')
  }

  return (
    <>
      <header className="w-full bg-white border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => setOpen(true)} className="text-2xl">☰</button>

          {/* ✅ Theme toggle on logo click */}
          <button onClick={toggleTheme} className="flex items-center gap-2 focus:outline-none">
            <Image src="/logo.png" alt="Cloak" width={36} height={36} className="rounded-full" />
            <span className="font-bold text-lg">Cloak</span>
          </button>

          <div className="flex items-center gap-3">
            <button onClick={() => setInstallVisible(true)} aria-label="Install app" className="text-lg">📲</button>
            <button className="text-lg">👤</button>
            <button className="text-lg">🛒</button>
          </div>
        </div>

        {/* location bar */}
        <div className="px-4 py-2 border-t text-sm">
          <span>📍</span>
          <span className="ml-2">Location not set</span>
          <button className="text-sky-600 ml-3">Select delivery location</button>
        </div>

        {/* search bar */}
        <div className="px-4 py-3">
          <input
            placeholder="Search for Products"
            className="w-full border border-gray-200 rounded-full py-2 px-4 text-sm focus:outline-none"
          />
        </div>
      </header>

      <DrawerMenu open={open} onClose={() => setOpen(false)} onInstall={() => setInstallVisible(true)} />
      <InstallPopup visible={installVisible} onClose={() => setInstallVisible(false)} />
    </>
  )
}
