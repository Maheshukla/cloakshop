 'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function InstallPopup({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkMobile = () => setIsMobile(window.innerWidth <= 768)
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }
  }, [])

  if (!visible || !isMobile) return null


  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center">
      <div className="bg-white rounded-t-2xl w-full max-w-md p-5 animate-fadeIn">
          <div className="flex items-start gap-3">
          <Image src="/logo.png" alt="logo" width={56} height={56} className="w-14 h-14 rounded-full" />
          <div>
            <h3 className="text-lg font-semibold">Install Cloak App</h3>
            <p className="text-sm text-gray-600">Get better experience on your phone</p>
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded-full text-gray-700">Cancel</button>
          <button onClick={() => { alert('Demo install'); onClose() }} className="px-4 py-2 bg-sky-600 text-white rounded-full">Install</button>
        </div>
      </div>
    </div>
  )
}
