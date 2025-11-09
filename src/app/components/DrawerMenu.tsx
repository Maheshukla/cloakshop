'use client'
import Link from 'next/link'

export default function DrawerMenu({ open, onClose, onInstall }: { open: boolean; onClose: () => void; onInstall: () => void }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>

      <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-lg p-4 animate-slideIn">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Hello</h3>
          <button onClick={onClose} className="text-2xl">×</button>
        </div>

        <ul className="space-y-3 text-sm font-medium">
          <li><Link href="/sign-in" className="block">Login & Signup</Link></li>
          <li><Link href="#" className="block">SuperCoin Zone</Link></li>
          <li><Link href="#" className="block">Flipack Plus Zone</Link></li>
          <li><Link href="#" className="block">All Categories</Link></li>
          <li><button onClick={onInstall} className="block text-sky-600">Download Cloak App</button></li>
          <li><Link href="#" className="block">My Orders</Link></li>
          <li><Link href="#" className="block">My Cart</Link></li>
          <li><Link href="#" className="block">My Wishlist</Link></li>
          <li><Link href="#" className="block">Notifications</Link></li>
        </ul>

        <div className="mt-6">
          <div className="text-xs text-gray-500 mb-2">Choose language</div>
          <div className="space-y-2">
            <button className="block text-sm text-gray-700">English</button>
            <button className="block text-sm text-gray-700">हिन्दी</button>
          </div>
        </div>
      </aside>
    </div>
  )
}
